import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageIntro
      title="Contact us"
      description="Send us a question and our support team will reply by email."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
