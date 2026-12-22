import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { DayStrip, type DaySlot } from "@/components/day-strip";
import { getSessionUser } from "@/lib/session";

const slot = (start: number, end: number, open: boolean): DaySlot => ({ start, end, open });

const exampleDays = [
  { department: "Cardiology", next: "10 am", slots: [slot(9, 10, false), slot(10, 11, true), slot(15, 16, false)] },
  { department: "Pediatrics", next: "12 pm", slots: [slot(9, 11, false), slot(12, 13, true), slot(18, 19, true)] },
  { department: "Dermatology", next: "5 pm", slots: [slot(14, 15, false), slot(15, 16, false), slot(17, 18, true)] },
];

export default async function AuthLayout({ children }: { children: ReactNode }) {
  if (await getSessionUser()) redirect("/dashboard");

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-16 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,26rem)_1fr] lg:py-16">
      <div className="mx-auto w-full max-w-md lg:mx-0">{children}</div>
      <aside className="hidden self-start rounded-lg border bg-card p-10 lg:block">
        <h2 className="max-w-md text-2xl font-bold">One line shows a whole day, so you know when to come.</h2>
        <ul className="mt-10 space-y-8">
          {exampleDays.map(({ department, next, slots }) => (
            <li key={department}>
              <p className="mb-2 flex justify-between text-sm">
                <span className="font-semibold">{department}</span>
                <span className="text-muted-foreground">Next open slot: {next}</span>
              </p>
              <DayStrip slots={slots} label={`Example day in ${department}. The next open slot is at ${next}.`} />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">Example schedules</p>
      </aside>
    </div>
  );
}
