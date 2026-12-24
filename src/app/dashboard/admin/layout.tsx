import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { requireRole } from "@/lib/session";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  // Each page checks this too, because Next.js can load a page without running its layout again.
  await requireRole("admin");
  return (
    <>
      <AdminNav />
      {children}
    </>
  );
}
