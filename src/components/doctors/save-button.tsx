"use client";

import { Bookmark } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useSaved } from "./saved-provider";

interface SaveButtonProps {
  slug: string;
  name: string;
  /** Shows the word next to the icon. */
  labelled?: boolean;
  className?: string;
}

/** Bookmarks a doctor. Visitors are asked to log in, and doctors and admins do not see it. */
export function SaveButton({ slug, name, labelled = false, className }: SaveButtonProps) {
  const { user } = useAuth();
  const { isSaved, toggle } = useSaved();
  const [pending, setPending] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  if (user !== "loading" && user && user.role !== "patient") return null;

  const saved = isSaved(slug);
  const look = {
    variant: labelled ? "outline" : "ghost",
    size: labelled ? "default" : "icon",
    // Keeps its place while we find out who is looking, so nothing jumps.
    className: cn(user === "loading" && "invisible", className),
  } as const;
  const content = (
    <>
      <Bookmark aria-hidden="true" className={cn("size-5!", saved && "fill-primary text-primary")} />
      {labelled && (saved ? "Saved" : "Save doctor")}
    </>
  );

  if (!user) {
    return (
      <Button asChild {...look}>
        <Link href={`/login?next=${encodeURIComponent(pathname)}`} aria-label={`Log in to save ${name}`}>
          {content}
        </Link>
      </Button>
    );
  }

  async function handleClick() {
    setPending(true);
    try {
      await toggle(slug);
      toast.success(saved ? `${name} is no longer saved.` : `${name} is in your saved specialists.`);
      if (pathname.startsWith("/dashboard/patient")) router.refresh();
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      toast.error(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <Button {...look} disabled={pending} aria-pressed={saved} aria-label={`Save ${name}`} onClick={() => void handleClick()}>
      {content}
    </Button>
  );
}
