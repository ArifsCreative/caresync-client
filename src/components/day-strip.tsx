import { cn } from "@/lib/utils";

export interface DaySlot {
  /** Hours on a 24-hour clock. 9.5 means 9:30. */
  start: number;
  end: number;
  open: boolean;
}

interface DayStripProps {
  slots: DaySlot[];
  /** Read aloud to screen readers in place of the drawing. */
  label: string;
  from?: number;
  to?: number;
  className?: string;
}

function formatHour(hour: number) {
  return `${hour % 12 === 0 ? 12 : hour % 12}${hour < 12 ? "am" : "pm"}`;
}

/** The CareSync signature: a doctor's day on one line, with open slots lit. */
export function DayStrip({ slots, label, from = 9, to = 21, className }: DayStripProps) {
  const span = to - from;
  const position = (hour: number) => `${((hour - from) / span) * 100}%`;
  const hours = Array.from({ length: span + 1 }, (_, index) => from + index);

  return (
    <div role="img" aria-label={label} className={cn("w-full", className)}>
      <div className="relative h-12 overflow-hidden rounded-md border bg-muted">
        {hours.slice(1, -1).map((hour) => (
          <span key={hour} className="absolute inset-y-0 w-px bg-border" style={{ left: position(hour) }} />
        ))}
        {slots.map((slot, index) => (
          <span
            key={slot.start}
            className={cn(
              "absolute inset-y-1.5 rounded-sm",
              slot.open ? "animate-slot-lit bg-slot" : "bg-foreground/20",
            )}
            style={{
              left: `calc(${position(slot.start)} + 2px)`,
              width: `calc(${((slot.end - slot.start) / span) * 100}% - 4px)`,
              animationDelay: `${200 + index * 90}ms`,
            }}
          />
        ))}
      </div>
      <div className="relative mt-2 h-4 text-xs text-muted-foreground tabular-nums">
        {hours
          .filter((hour) => (hour - from) % 3 === 0)
          .map((hour) => (
            <span
              key={hour}
              className={cn("absolute", hour === to ? "-translate-x-full" : hour !== from && "-translate-x-1/2")}
              style={{ left: position(hour) }}
            >
              {formatHour(hour)}
            </span>
          ))}
      </div>
    </div>
  );
}
