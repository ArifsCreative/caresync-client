"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

// next-themes sets the theme with a small script in the server's HTML, before the page is painted.
// React warns when it has to create that script again in the browser, where it never runs.
// Marking the browser's copy as plain data stops the warning and changes nothing else.
const scriptProps = { type: typeof window === "undefined" ? "text/javascript" : "application/json" };

/** Follows the device setting until the visitor picks a theme, then remembers that choice. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
