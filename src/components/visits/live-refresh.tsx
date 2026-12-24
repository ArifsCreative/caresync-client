"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const EVERY_MS = 10_000;

/** Asks the server for the page's data again and again, so a change by the other side appears without a reload. */
export function LiveRefresh() {
  const router = useRouter();

  useEffect(() => {
    // A hidden tab stays quiet and catches up as soon as it is opened again.
    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const timer = setInterval(refresh, EVERY_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [router]);

  return null;
}
