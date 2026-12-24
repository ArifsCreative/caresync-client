"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLinks } from "@/config/account-links";
import { cn } from "@/lib/utils";

/** The sections of the admin dashboard. Scrolls sideways on a small screen. */
export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin sections" className="border-b bg-card">
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-2 sm:px-4">
        {adminLinks.map(({ href, label }) => {
          const current = href === "/dashboard/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "block border-b-2 border-transparent px-3 py-3 text-sm font-semibold whitespace-nowrap text-muted-foreground -outline-offset-2 hover:text-foreground",
                  current && "border-primary text-foreground",
                )}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
