import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <PageIntro
      title="About CareSync"
      description="Who we are, the clinics we work with and the standards our doctors meet."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
