"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { UserMenu } from "./user-menu";

/** The right end of the navbar: login buttons for visitors, a menu for members. */
export function AccountArea() {
  const { user } = useAuth();

  // Holds the space until we know, so the buttons never flash for someone who is logged in.
  if (user === "loading") return <div aria-hidden="true" className="h-10 w-10 rounded-md bg-muted sm:w-44" />;
  if (user) return <UserMenu user={user} />;

  return (
    <div className="hidden items-center gap-2 sm:flex">
      <Button asChild variant="ghost">
        <Link href="/login">Login</Link>
      </Button>
      <Button asChild>
        <Link href="/register">Register</Link>
      </Button>
    </div>
  );
}
