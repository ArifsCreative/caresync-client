"use client";

import Link from "next/link";
import { useState } from "react";
import type { DoctorDay } from "@/lib/doctors";
import { comingWeek, countOpen, formatDay, formatFee, formatTime, modeLabels } from "@/lib/format";
import { cn } from "@/lib/utils";
import { AvailabilityStrip } from "./availability-strip";

/** The doctor's coming week, one strip per day. Choosing a day lists its open times, and each time leads to the booking page. */
export function WeekBoard({ slug, week, today }: { slug: string; week: DoctorDay[]; today: string }) {
  const days = comingWeek(today).map((date) => week.find((day) => day.date === date) ?? { date, slots: [] });
  const [selected, setSelected] = useState(() => days.find((day) => countOpen(day) > 0)?.date ?? today);
  const openSlots = days.find(({ date }) => date === selected)?.slots.filter(({ open }) => open) ?? [];

  return (
    <div className="rounded-lg border bg-card p-3 text-card-foreground sm:p-5">
      <ul className="space-y-1">
        {days.map((day, index) => {
          const open = countOpen(day);
          return (
            <li key={day.date}>
              <button
                type="button"
                aria-pressed={day.date === selected}
                disabled={open === 0}
                onClick={() => setSelected(day.date)}
                className={cn(
                  "grid w-full grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-start gap-3 rounded-md p-2 text-left text-sm sm:grid-cols-[6.5rem_minmax(0,1fr)_4rem]",
                  open > 0 && "cursor-pointer hover:bg-accent/60",
                  day.date === selected && open > 0 && "bg-accent hover:bg-accent",
                )}
              >
                <span className={cn("pt-2 font-semibold", open === 0 && "font-normal text-muted-foreground")}>
                  {formatDay(day.date, today)}
                </span>
                <AvailabilityStrip day={day} showHours={index === days.length - 1} />
                <span className="pt-2 text-right text-muted-foreground tabular-nums">
                  {open > 0 ? `${open} open` : day.slots.length > 0 ? "None" : "Away"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite" className="mt-4 border-t pt-5">
        {openSlots.length > 0 ? (
          <>
            <h3 className="font-semibold">Open times: {formatDay(selected, today)}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {openSlots.map((slot) => (
                <li key={slot.id}>
                  <Link
                    href={`/doctors/${slug}/book?slot=${slot.id}`}
                    className="block rounded-md border border-input bg-background px-3 py-2 hover:border-primary hover:bg-accent"
                  >
                    <span className="block font-semibold tabular-nums">
                      <span className="sr-only">Book </span>
                      {formatTime(slot.start)}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {modeLabels[slot.mode]}, {formatFee(slot.fee)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              Choose a time to book it. All times are Bangladesh time.
            </p>
          </>
        ) : (
          <p>This doctor has no open slots in the next seven days. Please check again soon.</p>
        )}
      </div>
    </div>
  );
}
