import type { Metadata } from "next";
import Link from "next/link";
import { DoctorRow } from "@/components/doctors/doctor-row";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import type { DoctorCard } from "@/lib/doctors";
import { dhakaToday } from "@/lib/format";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Saved specialists" };

export default async function SavedPage() {
  await requireRole("patient");
  const { doctors } = await fetchFromApi<{ doctors: DoctorCard[] }>("/saved");
  const today = dhakaToday();

  return (
    <PageIntro title="Saved specialists" description="Your doctors and their next open slots, ready to book.">
      {doctors.length > 0 ? (
        <ul className="mt-10 space-y-4">
          {doctors.map((doctor) => (
            <DoctorRow key={doctor.slug} doctor={doctor} today={today} />
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-lg border bg-card px-6 py-12">
          <h2 className="text-xl font-semibold">You have not saved a doctor yet</h2>
          <p className="mt-2 text-muted-foreground">Press the bookmark next to a doctor&apos;s name to keep them here.</p>
          <Button asChild className="mt-6">
            <Link href="/doctors">Find a specialist</Link>
          </Button>
        </div>
      )}
    </PageIntro>
  );
}
