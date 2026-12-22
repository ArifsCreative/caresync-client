import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Schedule queue" };

export default async function QueuePage() {
  await requireRole("operator");
  return (
    <PageIntro title="Schedule queue" description="See who is coming, their symptoms and their history.">
      <UnderConstruction />
    </PageIntro>
  );
}
