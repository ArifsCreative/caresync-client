import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { PhotoForm } from "@/components/profile/photo-form";
import { ProfileForm } from "@/components/profile/profile-form";
import { fetchFromApi, requireUser } from "@/lib/session";
import type { Profile } from "@/lib/support";

export const metadata: Metadata = { title: "Profile settings" };

export default async function ProfilePage() {
  const user = await requireUser("/profile");
  const { profile } = await fetchFromApi<{ profile: Profile }>("/profile");
  return (
    <PageIntro title="Profile settings" description="Update your name, bio, phone number and photo.">
      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="max-w-xl">
          <h2 className="mb-4 text-2xl font-semibold">Your details</h2>
          <ProfileForm profile={profile} role={user.role} />
        </section>
        <div className="max-w-xl space-y-10">
          <PhotoForm name={profile.name} avatarUrl={profile.avatarUrl} />
          {profile.publicPage && (
            <p>
              Patients see your text and photo on{" "}
              <Link href={profile.publicPage} className="font-semibold text-primary underline underline-offset-4">
                your public page
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </PageIntro>
  );
}
