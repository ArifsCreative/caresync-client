import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DayStrip } from "@/components/day-strip";
import { PageIntro } from "@/components/layout/page-intro";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LiveRefresh } from "@/components/visits/live-refresh";
import { VisitBadge } from "@/components/visits/visit-badge";
import type { QueueVisit } from "@/lib/appointments";
import { addDays, dhakaToday, formatDay, formatTime, modeLabels, plural, toHours } from "@/lib/format";
import type { Application } from "@/lib/practice";
import { readDate } from "@/lib/search-date";
import { fetchFromApi, requireRole } from "@/lib/session";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Schedule queue" };

interface Queue {
  date: string;
  visits: QueueVisit[];
  /** Days from today on that have patients. */
  days: { date: string; count: number }[];
}

const queueHref = (date: string) => `/dashboard/operator/queue?date=${date}`;

export default async function QueuePage({ searchParams }: PageProps<"/dashboard/operator/queue">) {
  await requireRole("operator");
  const { application } = await fetchFromApi<{ application: Application | null }>("/operator/application");
  if (application?.status !== "approved") redirect("/dashboard/operator");

  const today = dhakaToday();
  const chosen = readDate((await searchParams).date) ?? today;
  const { date, visits, days } = await fetchFromApi<Queue>(`/operator/queue?date=${chosen}`);

  return (
    <PageIntro title="Schedule queue" description="Paid visits only. New bookings appear here by themselves.">
      <LiveRefresh />
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section className="rounded-lg border bg-card p-4 text-card-foreground sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">
              {formatDay(date, today)}
              <span className="font-sans text-base font-normal text-muted-foreground">
                {" "}
                {plural(visits.length, "patient")}
              </span>
            </h2>
            <div className="flex gap-1">
              <Button asChild variant="ghost" size="icon">
                <Link href={queueHref(addDays(date, -1))} aria-label="Previous day">
                  <ChevronLeft aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href={queueHref(addDays(date, 1))} aria-label="Next day">
                  <ChevronRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
          <DayStrip
            size="sm"
            className="mt-4"
            label={`${plural(visits.length, "visit")} on this day.`}
            slots={visits.map(({ start, end }) => ({ start: toHours(start), end: toHours(end), open: false }))}
          />
          {visits.length > 0 ? (
            <ol className="mt-4 divide-y border-t">
              {visits.map((visit) => (
                <li key={visit.id}>
                  <Link
                    href={`/dashboard/operator/queue/${visit.id}`}
                    className="-mx-2 grid min-h-24 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 rounded-md px-2 py-4 hover:bg-accent/60 sm:grid-cols-[5.5rem_auto_minmax(0,1fr)_auto]"
                  >
                    <span className="col-span-2 font-semibold tabular-nums sm:col-span-1">
                      {formatTime(visit.start)}
                    </span>
                    <Avatar name={visit.patient.name} src={visit.patient.avatarUrl} />
                    <span className="min-w-0">
                      <span className="block font-semibold wrap-anywhere">{visit.patient.name}</span>
                      <span className="line-clamp-1 text-sm text-muted-foreground wrap-anywhere">
                        {modeLabels[visit.mode]}. {visit.symptoms}
                      </span>
                    </span>
                    <span className="col-span-2 sm:col-span-1">
                      <VisitBadge {...visit} />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-5 text-muted-foreground">Nobody has booked this day.</p>
          )}
        </section>

        <nav aria-label="Days with patients">
          <h2 className="text-lg font-semibold">Days with patients</h2>
          {days.length > 0 ? (
            <ul className="mt-3 space-y-1">
              {days.map((day) => (
                <li key={day.date}>
                  <Link
                    href={queueHref(day.date)}
                    aria-current={day.date === date ? "page" : undefined}
                    className={cn(
                      "flex justify-between gap-4 rounded-md px-3 py-2 hover:bg-accent",
                      day.date === date && "bg-accent font-semibold",
                    )}
                  >
                    {formatDay(day.date, today)}
                    <span className="text-muted-foreground tabular-nums">{plural(day.count, "patient")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted-foreground">No bookings ahead yet.</p>
          )}
        </nav>
      </div>
    </PageIntro>
  );
}
