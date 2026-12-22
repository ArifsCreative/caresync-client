import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My appointments" };

export default async function AppointmentsPage() {
  await requireRole("patient");
  return (
    <PageIntro title="My appointments" description="Follow each visit from booking to prescription.">
      <UnderConstruction />
    </PageIntro>
  );
}
