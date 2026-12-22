"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainLinks } from "@/config/navigation";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {mainLinks.map(({ href, label }) => {
        const active = isActive(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex h-16 items-center px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
                active && "text-foreground",
              )}
            >
              {label}
              {active && <span className="absolute inset-x-3 bottom-0 h-1 rounded-t-sm bg-slot" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="flex flex-col">
      {mainLinks.map(({ href, label }) => {
        const active = isActive(pathname, href);
        return (
          <li key={href} className="border-b">
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className="flex h-13 items-center justify-between text-lg font-medium"
            >
              {label}
              {active && <span className="h-2 w-6 rounded-sm bg-slot" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
