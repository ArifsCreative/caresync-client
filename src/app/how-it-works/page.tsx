import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <PageIntro
      title="How CareSync works"
      description="Find a doctor, pick a slot, pay securely and get your consultation."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
