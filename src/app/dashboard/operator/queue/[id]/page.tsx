import { Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RecordForm } from "@/components/operator/record-form";
import { VisitSteps } from "@/components/operator/visit-steps";
import { Avatar } from "@/components/ui/avatar";
import { RecordView } from "@/components/visits/record-view";
import { VisitBadge } from "@/components/visits/visit-badge";
import type { QueueVisitDetail } from "@/lib/appointments";
import { dhakaToday, formatDay, formatLongDate, formatTime, modeLabels } from "@/lib/format";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Patient visit" };

export default async function PatientVisitPage({ params }: PageProps<"/dashboard/operator/queue/[id]">) {
  await requireRole("operator");
  const { id } = await params;
  if (!/^[a-f\d]{24}$/.test(id)) notFound();
  const { visit } = await fetchFromApi<{ visit: QueueVisitDetail }>(`/operator/queue/${id}`);
  const canWrite = visit.status === "in-progress" || visit.status === "completed";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href={`/dashboard/operator/queue?date=${visit.date}`}
        className="text-sm text-muted-foreground hover:text-foreground hover:underline"
      >
        Back to the queue
      </Link>
      <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        <Avatar name={visit.patient.name} src={visit.patient.avatarUrl} className="size-20 text-2xl" />
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl">{visit.patient.name}</h1>
          <p className="mt-1 text-lg text-muted-foreground">
            {formatDay(visit.date, dhakaToday())}, {formatTime(visit.start)} to {formatTime(visit.end)}.{" "}
            {modeLabels[visit.mode]}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <VisitBadge {...visit} />
            <a href={`tel:${visit.phone}`} className="inline-flex items-center gap-1.5 font-semibold hover:underline">
              <Phone aria-hidden="true" className="size-4 text-primary" /> {visit.phone}
            </a>
          </div>
        </div>
      </header>
      <div className="mt-6">
        <VisitSteps visit={visit} />
      </div>

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="text-2xl font-semibold">Symptoms</h2>
            <p className="mt-3 max-w-2xl leading-relaxed whitespace-pre-line wrap-anywhere">{visit.symptoms}</p>
          </section>
          {visit.about && (
            <section>
              <h2 className="text-2xl font-semibold">What the patient wants you to know</h2>
              <p className="mt-3 max-w-2xl leading-relaxed whitespace-pre-line wrap-anywhere">{visit.about}</p>
            </section>
          )}
          <section className="max-w-2xl">
            <h2 className="mb-4 text-2xl font-semibold">Prescription and notes</h2>
            {canWrite ? (
              <RecordForm visitId={visit.id} record={visit.record} />
            ) : (
              <p className="text-muted-foreground">You can write these once you start the visit.</p>
            )}
          </section>
        </div>
        <aside>
          <h2 className="text-xl font-semibold">Earlier visits with you</h2>
          {visit.history.length > 0 ? (
            <ul className="mt-3 divide-y border-y">
              {visit.history.map((past) => (
                <li key={past.id}>
                  <details className="py-3">
                    <summary className="cursor-pointer font-semibold">
                      {formatLongDate(past.date)}
                      <span className="block pl-4 text-sm font-normal text-muted-foreground wrap-anywhere">
                        {past.record?.diagnosis ?? "No prescription"}
                      </span>
                    </summary>
                    <div className="mt-4 space-y-5">
                      <div>
                        <h3 className="text-sm font-semibold text-muted-foreground">Symptoms</h3>
                        <p className="mt-1 whitespace-pre-line wrap-anywhere">{past.symptoms}</p>
                      </div>
                      {past.record && <RecordView record={past.record} />}
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted-foreground">This is the first visit.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
