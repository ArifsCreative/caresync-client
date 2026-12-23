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
  /** "sm" fits inside a card or a list row. */
  size?: "default" | "sm";
  showHours?: boolean;
  className?: string;
}

function formatHour(hour: number) {
  return `${hour % 12 === 0 ? 12 : hour % 12}${hour < 12 ? "am" : "pm"}`;
}

/** The CareSync signature: a doctor's day on one line, with open slots lit. */
export function DayStrip({
  slots,
  label,
  from = 9,
  to = 21,
  size = "default",
  showHours = true,
  className,
}: DayStripProps) {
  const span = to - from;
  const position = (hour: number) => `${((hour - from) / span) * 100}%`;
  const hours = Array.from({ length: span + 1 }, (_, index) => from + index);

  return (
    <div role="img" aria-label={label} className={cn("@container w-full", className)}>
      <div className={cn("relative overflow-hidden rounded-md border bg-muted", size === "sm" ? "h-9" : "h-12")}>
        {hours.slice(1, -1).map((hour) => (
          <span key={hour} className="absolute inset-y-0 w-px bg-border" style={{ left: position(hour) }} />
        ))}
        {slots.map((slot, index) => (
          <span
            key={slot.start}
            className={cn("absolute inset-y-1.5 rounded-[3px]", slot.open ? "animate-slot-lit bg-slot" : "bg-booked")}
            style={{
              left: `calc(${position(slot.start)} + 1.5px)`,
              width: `calc(${((slot.end - slot.start) / span) * 100}% - 3px)`,
              animationDelay: `${200 + index * (size === "sm" ? 45 : 130)}ms`,
            }}
          />
        ))}
      </div>
      {showHours && (
        <div className="relative mt-2 h-4 text-xs text-muted-foreground tabular-nums">
          {hours
            .filter((hour) => (hour - from) % 3 === 0)
            .map((hour) => (
              <span
                key={hour}
                className={cn(
                "absolute",
                // A narrow strip has room for the first, middle and last hour only.
                (hour - from) % 6 !== 0 && "hidden @3xs:inline",
                hour === to ? "-translate-x-full" : hour !== from && "-translate-x-1/2")}
                style={{ left: position(hour) }}
              >
                {formatHour(hour)}
              </span>
            ))}
        </div>
      )}
    </div>
  );
}
