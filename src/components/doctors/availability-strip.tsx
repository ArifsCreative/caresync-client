import { DayStrip } from "@/components/day-strip";
import type { DoctorDay } from "@/lib/doctors";
import { countOpen, formatTime, plural, toHours } from "@/lib/format";

interface AvailabilityStripProps {
  day: DoctorDay | undefined;
  showHours?: boolean;
  className?: string;
}

/** One real day from the database, drawn as a Day Strip. */
export function AvailabilityStrip({ day, showHours, className }: AvailabilityStripProps) {
  const slots = day?.slots ?? [];
  const firstOpen = slots.find(({ open }) => open);
  const label =
    day && firstOpen
      ? `${plural(countOpen(day), "open slot")}, the first at ${formatTime(firstOpen.start)}.`
      : "No open slots.";

  return (
    <DayStrip
      slots={slots.map(({ start, end, open }) => ({ start: toHours(start), end: toHours(end), open }))}
      label={label}
      size="sm"
      showHours={showHours}
      className={className}
    />
  );
}
