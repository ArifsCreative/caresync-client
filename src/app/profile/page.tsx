import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Profile settings" };

export default async function ProfilePage() {
  await requireUser("/profile");
  return (
    <PageIntro title="Profile settings" description="Update your name, bio, phone number and photo.">
      <UnderConstruction />
    </PageIntro>
  );
}
