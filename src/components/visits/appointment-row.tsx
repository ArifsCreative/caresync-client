import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { AppointmentSummary } from "@/lib/appointments";
import { formatDay, formatFee, formatTime, modeLabels } from "@/lib/format";
import { PendingActions } from "./pending-actions";
import { VisitBadge } from "./visit-badge";

/** One booking on the My Appointments page. */
export function AppointmentRow({ visit, today }: { visit: AppointmentSummary; today: string }) {
  const href = `/dashboard/patient/appointments/${visit.id}`;
  return (
    <li className="grid gap-x-6 gap-y-4 rounded-lg border bg-card p-4 text-card-foreground sm:p-5 md:min-h-32 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:items-center">
      <div>
        <p className="font-semibold">{formatDay(visit.date, today)}</p>
        <p className="font-display text-2xl font-bold tabular-nums">{formatTime(visit.start)}</p>
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold wrap-anywhere">
            <Link href={href} className="hover:underline">
              {visit.doctor.name}
            </Link>
          </h3>
          <VisitBadge {...visit} />
        </div>
        <p className="text-sm text-muted-foreground">
          {visit.clinic.name}. {modeLabels[visit.mode]}, {formatFee(visit.fee)}
        </p>
        {visit.canPay && visit.payUntil && (
          <p className="mt-1 text-sm">
            The slot is yours until{" "}
            {new Intl.DateTimeFormat("en-US", { timeStyle: "short", timeZone: "Asia/Dhaka" })
              .format(new Date(visit.payUntil))
              .toLowerCase()}
            . Pay before then to confirm it.
          </p>
        )}
        {visit.status === "completed" && !visit.reviewed && (
          <p className="mt-1 text-sm">You can now review this visit.</p>
        )}
      </div>
      {visit.canPay ? (
        <PendingActions id={visit.id} doctor={visit.doctor.name} />
      ) : (
        <Button asChild variant="outline" className="justify-self-start">
          <Link href={href} aria-label={`Open the visit with ${visit.doctor.name}`}>
            {visit.hasRecord ? "See prescription" : "Open visit"}
          </Link>
        </Button>
      )}
    </li>
  );
}
