import { DayStrip } from "@/components/day-strip";
import type { VisitMode } from "@/lib/doctors";
import { formatDate, formatFee, formatTime, modeLabels, toHours } from "@/lib/format";

interface VisitSummaryProps {
  doctor: string;
  clinic: string;
  date: string;
  start: string;
  end: string;
  mode: VisitMode;
  fee: number;
}

/** What is being booked, with the chosen slot lit on the doctor's day. */
export function VisitSummary({ doctor, clinic, date, start, end, mode, fee }: VisitSummaryProps) {
  const time = `${formatTime(start)} to ${formatTime(end)}`;
  return (
    <section aria-label="Your visit" className="rounded-lg border bg-card p-5 text-card-foreground">
      <p className="text-xl font-semibold">{doctor}</p>
      <p className="text-muted-foreground">{clinic}</p>
      <p className="mt-5 text-lg">
        <strong>{formatDate(date)}</strong>, {time}
      </p>
      <DayStrip
        size="sm"
        className="mt-2"
        slots={[{ start: toHours(start), end: toHours(end), open: true }]}
        label={`Your slot: ${time}.`}
      />
      <dl className="mt-5 divide-y border-t">
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-muted-foreground">Visit type</dt>
          <dd className="font-medium">{modeLabels[mode]}</dd>
        </div>
        <div className="flex justify-between gap-4 pt-3">
          <dt className="text-muted-foreground">Consultation fee</dt>
          <dd className="text-lg font-semibold tabular-nums">{formatFee(fee)}</dd>
        </div>
      </dl>
    </section>
  );
}
