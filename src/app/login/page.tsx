import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <PageIntro
      title="Log in to CareSync"
      description="See your appointments, payments and prescriptions in one place."
    >
      <UnderConstruction />
    </PageIntro>
  );
}
