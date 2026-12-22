import Link from "next/link";
import { DayStrip, type DaySlot } from "@/components/day-strip";
import { Button } from "@/components/ui/button";

const exampleDay: DaySlot[] = [
  { start: 9, end: 10, open: false },
  { start: 10, end: 11, open: true },
  { start: 11.5, end: 12.5, open: false },
  { start: 14, end: 15, open: true },
  { start: 15, end: 16, open: true },
  { start: 17, end: 18, open: false },
  { start: 18, end: 19, open: false },
  { start: 19.5, end: 20.5, open: true },
];

export default function HomePage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-6xl">
        See the doctor&apos;s day. Take the open slot.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        CareSync shows when each verified specialist is really free, so you can book an online or in-person visit without
        calling a clinic.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/doctors">Find a specialist</Link>
      </Button>

      <figure className="mt-16">
        <DayStrip
          slots={exampleDay}
          label="Example of a doctor's day. Open slots: 10 to 11 am, 2 to 3 pm, 3 to 4 pm and 7:30 to 8:30 pm."
        />
        <figcaption className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-[3px] bg-slot" /> Open slot
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-[3px] bg-foreground/20" /> Booked
          </span>
          <span>An example day, 9 am to 9 pm</span>
        </figcaption>
      </figure>
    </section>
  );
}
