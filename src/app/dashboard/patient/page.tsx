import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Patient dashboard" };

export default async function PatientDashboardPage() {
  const user = await requireRole("patient");
  return (
    <PageIntro title={`Hello, ${user.name}`} description="Your upcoming visits, payments and receipts will be here.">
      <UnderConstruction />
    </PageIntro>
  );
}
