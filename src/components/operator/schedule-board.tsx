"use client";

import { ChevronLeft, ChevronRight, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DayStrip } from "@/components/day-strip";
import { Button } from "@/components/ui/button";
import { addDays, comingWeek, formatDate, formatDay, formatFee, formatTime, modeLabels, plural, toHours } from "@/lib/format";
import type { OwnSlot } from "@/lib/practice";
import { cn } from "@/lib/utils";
import { AddSlotsForm } from "./add-slots-form";
import { EditSlotDialog, RemoveSlotDialog } from "./slot-dialogs";

interface ScheduleBoardProps {
  slots: OwnSlot[];
  /** The first day on the board. */
  from: string;
  today: string;
  fee: number;
}

function SlotNote({ slot }: { slot: OwnSlot }) {
  if (slot.status === "booked") return <span className="text-sm font-semibold">Booked</span>;
  if (slot.status === "held") return <span className="text-sm font-semibold">Being booked</span>;
  return <span className="text-sm text-muted-foreground">Past</span>;
}

export function ScheduleBoard({ slots, from, today, fee }: ScheduleBoardProps) {
  const days = comingWeek(from);
  const [selected, setSelected] = useState(from);
  const [dialog, setDialog] = useState<{ kind: "edit" | "remove"; slot: OwnSlot } | null>(null);
  const slotsOn = (date: string) => slots.filter((slot) => slot.date === date);
  const daySlots = slotsOn(selected);
  const closeDialog = () => setDialog(null);
  const weekHref = (date: string) =>
    date === today ? "/dashboard/operator/schedule" : `/dashboard/operator/schedule?from=${date}`;

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="rounded-lg border bg-card p-3 text-card-foreground sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3 px-2">
          <h2 className="text-xl font-semibold">
            {formatDate(from)} to {formatDate(addDays(from, 6))}
          </h2>
          <div className="flex gap-1">
            {from > today && (
              <Button asChild variant="ghost" size="icon">
                <Link href={weekHref(addDays(from, -7))} aria-label="Previous week">
                  <ChevronLeft aria-hidden="true" />
                </Link>
              </Button>
            )}
            <Button asChild variant="ghost" size="icon">
              <Link href={weekHref(addDays(from, 7))} aria-label="Next week">
                <ChevronRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <ul className="space-y-1">
          {days.map((date, index) => {
            const list = slotsOn(date);
            const open = list.filter((slot) => slot.status === "open" && !slot.past).length;
            const booked = list.filter((slot) => slot.status === "booked").length;
            return (
              <li key={date}>
                <button
                  type="button"
                  aria-pressed={date === selected}
                  onClick={() => setSelected(date)}
                  className={cn(
                    "grid w-full cursor-pointer grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-start gap-3 rounded-md p-2 text-left text-sm hover:bg-accent/60 sm:grid-cols-[6.5rem_minmax(0,1fr)_4rem]",
                    date === selected && "bg-accent hover:bg-accent",
                  )}
                >
                  <span className="pt-2 font-semibold">{formatDay(date, today)}</span>
                  <DayStrip
                    size="sm"
                    showHours={index === days.length - 1}
                    label={`${plural(open, "open slot")}, ${booked} booked.`}
                    slots={list.map((slot) => ({
                      start: toHours(slot.start),
                      end: toHours(slot.end),
                      open: slot.status === "open" && !slot.past,
                    }))}
                  />
                  <span className="pt-2 text-right text-muted-foreground tabular-nums">{open} open</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 border-t px-2 pt-5">
          <h3 className="font-semibold">{formatDay(selected, today)}</h3>
          {daySlots.length > 0 ? (
            <ul className="mt-2 divide-y">
              {daySlots.map((slot) => (
                <li key={slot.id} className="flex min-h-14 items-center justify-between gap-3 py-2">
                  <div>
                    <p className="font-semibold tabular-nums">
                      {formatTime(slot.start)} to {formatTime(slot.end)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {modeLabels[slot.mode]}, {formatFee(slot.fee)}
                    </p>
                  </div>
                  {slot.status === "open" && !slot.past ? (
                    <div className="flex">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit the ${formatTime(slot.start)} slot`}
                        onClick={() => setDialog({ kind: "edit", slot })}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Remove the ${formatTime(slot.start)} slot`}
                        onClick={() => setDialog({ kind: "remove", slot })}
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  ) : (
                    <SlotNote slot={slot} />
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted-foreground">No slots on this day. Add some with the form.</p>
          )}
        </div>
      </div>

      <AddSlotsForm date={selected} today={today} fee={fee} />

      {dialog?.kind === "edit" && <EditSlotDialog slot={dialog.slot} today={today} onClose={closeDialog} />}
      {dialog?.kind === "remove" && <RemoveSlotDialog slot={dialog.slot} today={today} onClose={closeDialog} />}
    </div>
  );
}
