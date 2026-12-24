import type { Metadata } from "next";
import Link from "next/link";
import { VisitSummary } from "@/components/booking/visit-summary";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { LiveRefresh } from "@/components/visits/live-refresh";
import { VisitBadge } from "@/components/visits/visit-badge";
import { type AppointmentSummary, isUpcoming } from "@/lib/appointments";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Patient dashboard" };

export default async function PatientDashboardPage() {
  const user = await requireRole("patient");
  const { appointments } = await fetchFromApi<{ appointments: AppointmentSummary[] }>("/appointments");
  const next = appointments.filter(isUpcoming).at(-1);
  const counts = [
    { label: "Upcoming visits", value: appointments.filter(isUpcoming).length },
    { label: "Completed visits", value: appointments.filter(({ status }) => status === "completed").length },
    { label: "Prescriptions", value: appointments.filter(({ hasRecord }) => hasRecord).length },
  ];

  return (
    <PageIntro
      title={`Hello, ${user.name}`}
      description={next ? "Here is your next visit." : "You have no visits ahead. Find a specialist when you need one."}
    >
      <LiveRefresh />
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        {next && (
          <div className="space-y-4">
            <VisitBadge {...next} />
            <VisitSummary
              doctor={next.doctor.name}
              clinic={next.clinic.name}
              date={next.date}
              start={next.start}
              end={next.end}
              mode={next.mode}
              fee={next.fee}
            />
            <Button asChild>
              <Link href={`/dashboard/patient/appointments/${next.id}`}>
                {next.canPay ? "Pay or cancel" : "Open this visit"}
              </Link>
            </Button>
          </div>
        )}
        <div className="max-w-xl">
          <dl className="divide-y border-y">
            {counts.map(({ label, value }) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                <dt>{label}</dt>
                <dd className="font-display text-2xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href="/dashboard/patient/appointments">My appointments</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard/patient/payments">Payment history</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard/patient/saved">Saved specialists</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/doctors">Find a specialist</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageIntro>
  );
}
