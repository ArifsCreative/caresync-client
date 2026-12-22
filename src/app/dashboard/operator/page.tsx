import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Doctor dashboard" };

export default async function OperatorDashboardPage() {
  const user = await requireRole("operator");
  return (
    <PageIntro title={`Hello, ${user.name}`} description="Your slots, patients and earnings will be here.">
      <UnderConstruction />
    </PageIntro>
  );
}
