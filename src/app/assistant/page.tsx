import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "AI Health Assistant" };

export default function AssistantPage() {
  return (
    <PageIntro
      title="AI Health Assistant"
      description="Describe your symptoms and learn which department to visit. It does not replace advice from a doctor."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
