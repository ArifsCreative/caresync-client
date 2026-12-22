import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <PageIntro
      title="Create your account"
      description="Join as a patient to book visits, or as a doctor to manage your schedule."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
