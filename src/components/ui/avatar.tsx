"use client";

import { Avatar as RadixAvatar } from "radix-ui";
import { cn } from "@/lib/utils";

function initials(name: string) {
  const words = name.trim().split(/\s+/);
  return `${words[0]?.[0] ?? ""}${words.length > 1 ? (words.at(-1)?.[0] ?? "") : ""}`.toUpperCase();
}

/** Shows the person's initials when there is no image or its link is broken. */
export function Avatar({ name, src, className }: { name: string; src: string | null; className?: string }) {
  return (
    <RadixAvatar.Root
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-secondary text-sm font-semibold text-secondary-foreground",
        className,
      )}
    >
      {src && <RadixAvatar.Image src={src} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />}
      <RadixAvatar.Fallback>{initials(name)}</RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}
