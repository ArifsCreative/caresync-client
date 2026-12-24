import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "@/components/booking/booking-form";
import { VisitSummary } from "@/components/booking/visit-summary";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { getDoctor } from "@/lib/doctors";
import { formatFee } from "@/lib/format";
import { fetchFromApi, requireUser } from "@/lib/session";
import type { Profile } from "@/lib/support";

export const metadata: Metadata = { title: "Book a visit" };

export default async function BookPage({ params, searchParams }: PageProps<"/doctors/[slug]/book">) {
  const { slug } = await params;
  const { slot: slotId } = await searchParams;
  const doctorPage = `/doctors/${slug}`;
  const user = await requireUser(typeof slotId === "string" ? `${doctorPage}/book?slot=${slotId}` : doctorPage);

  if (user.role !== "patient") {
    return (
      <PageIntro
        title="Booking is for patients"
        description="You are logged in with a doctor or admin account. Log in with a patient account to book a visit."
      >
        <Button asChild size="lg" variant="outline" className="mt-8">
          <Link href={doctorPage}>Back to the doctor</Link>
        </Button>
      </PageIntro>
    );
  }

  const doctor = await getDoctor(slug);
  const day = doctor.week.find(({ slots }) => slots.some(({ id }) => id === slotId));
  const slot = day?.slots.find(({ id }) => id === slotId);

  if (!day || !slot?.open) {
    return (
      <PageIntro
        title="This slot is not open any more"
        description={`Somebody may have just taken it, or its time has passed. ${doctor.name} may have others.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={`${doctorPage}#slots`}>See other slots</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/dashboard/patient/appointments">My appointments</Link>
          </Button>
        </div>
      </PageIntro>
    );
  }

  const { profile } = await fetchFromApi<{ profile: Profile }>("/profile");
  return (
    <PageIntro title="Book your visit" description="Tell the doctor what to prepare for, then pay to confirm.">
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="lg:order-2">
          <VisitSummary
            doctor={doctor.name}
            clinic={`${doctor.clinic.name}, ${doctor.city}`}
            date={day.date}
            start={slot.start}
            end={slot.end}
            mode={slot.mode}
            fee={slot.fee}
          />
        </div>
        <BookingForm slotId={slot.id} fee={formatFee(slot.fee)} phone={profile.phone} />
      </div>
    </PageIntro>
  );
}
