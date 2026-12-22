import Link from "next/link";
import { cn } from "@/lib/utils";

/** A medical cross whose crossbar is a day strip with one open slot lit. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <rect x="11" y="2" width="10" height="28" rx="3" className="fill-primary" />
      <rect x="2" y="11" width="28" height="10" rx="3" className="fill-primary" />
      <rect x="17.5" y="13.5" width="9.5" height="5" rx="1.25" className="fill-slot" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="CareSync home" className={cn("flex items-center gap-2.5 rounded-md", className)}>
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-tight">CareSync</span>
    </Link>
  );
}
