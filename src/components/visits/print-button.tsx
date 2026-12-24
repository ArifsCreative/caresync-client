"use client";

import { Printer } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

/** Opens the browser's print window, where "Save as PDF" downloads the page. */
export function PrintButton({ variant }: Pick<ComponentProps<typeof Button>, "variant">) {
  return (
    <Button size="lg" variant={variant} onClick={() => window.print()}>
      <Printer aria-hidden="true" /> Print or save
    </Button>
  );
}
