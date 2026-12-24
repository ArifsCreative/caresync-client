import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { AppointmentRow } from "@/components/visits/appointment-row";
import { LiveRefresh } from "@/components/visits/live-refresh";
import { type AppointmentSummary, isUpcoming } from "@/lib/appointments";
import { dhakaToday } from "@/lib/format";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My appointments" };

export default async function AppointmentsPage() {
  await requireRole("patient");
  const { appointments } = await fetchFromApi<{ appointments: AppointmentSummary[] }>("/appointments");
  const today = dhakaToday();
  // The API answers with the latest first. The next visit belongs at the top of the upcoming list.
  const upcoming = appointments.filter(isUpcoming).reverse();
  const past = appointments.filter((visit) => !isUpcoming(visit));

  return (
    <PageIntro
      title="My appointments"
      description="Follow each visit from booking to prescription. This page updates by itself."
    >
      <LiveRefresh />
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Upcoming</h2>
        {upcoming.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {upcoming.map((visit) => (
              <AppointmentRow key={visit.id} visit={visit} today={today} />
            ))}
          </ul>
        ) : (
          <div className="mt-3">
            <p className="text-muted-foreground">You have no visits ahead.</p>
            <Button asChild className="mt-4">
              <Link href="/doctors">Find a specialist</Link>
            </Button>
          </div>
        )}
      </section>
      {past.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Past and cancelled</h2>
          <ul className="mt-4 space-y-3">
            {past.map((visit) => (
              <AppointmentRow key={visit.id} visit={visit} today={today} />
            ))}
          </ul>
        </section>
      )}
    </PageIntro>
  );
}
