import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-foreground/40 bg-muted",
  good: "border-primary/50 bg-accent text-accent-foreground",
  strong: "border-primary bg-primary text-primary-foreground",
  bad: "border-destructive/60 bg-destructive/8",
};

export type BadgeTone = keyof typeof tones;

export function Badge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={cn("inline-block rounded-sm border px-2 py-1 text-xs leading-none font-semibold whitespace-nowrap", tones[tone])}
    >
      {children}
    </span>
  );
}
