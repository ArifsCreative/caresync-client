import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "Find Specialists" };

export default function DoctorsPage() {
  return (
    <PageIntro
      title="Find a specialist"
      description="Search verified doctors by department, city and consultation fee, then book an open slot."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
