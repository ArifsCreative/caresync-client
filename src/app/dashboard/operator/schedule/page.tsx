import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ScheduleBoard } from "@/components/operator/schedule-board";
import { PageIntro } from "@/components/layout/page-intro";
import { dhakaToday } from "@/lib/format";
import type { Application, OwnSlot } from "@/lib/practice";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My slots" };

/** Accepts a real date from today on. Anything else opens the current week. */
function readFrom(value: string | string[] | undefined, today: string) {
  if (typeof value !== "string" || !/^2\d{3}-\d{2}-\d{2}$/.test(value)) return today;
  const date = new Date(`${value}T00:00:00Z`);
  const real = !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
  return real && value > today ? value : today;
}

export default async function SchedulePage({ searchParams }: PageProps<"/dashboard/operator/schedule">) {
  await requireRole("operator");
  const { application } = await fetchFromApi<{ application: Application | null }>("/operator/application");
  if (application?.status !== "approved") redirect("/dashboard/operator");

  const today = dhakaToday();
  const from = readFrom((await searchParams).from, today);
  const { slots } = await fetchFromApi<{ slots: OwnSlot[] }>(`/slots?from=${from}`);

  return (
    <PageIntro title="My slots" description="Choose a day to see its slots. Patients see every open one at once.">
      <ScheduleBoard key={from} slots={slots} from={from} today={today} fee={application.fee} />
    </PageIntro>
  );
}
