import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "Clinics & Departments" };

export default function ClinicsPage() {
  return (
    <PageIntro
      title="Clinics and departments"
      description="See which departments and partner clinics you can book through CareSync."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
