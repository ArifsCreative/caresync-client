import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ScheduleBoard } from "@/components/operator/schedule-board";
import { PageIntro } from "@/components/layout/page-intro";
import { dhakaToday } from "@/lib/format";
import type { Application, OwnSlot } from "@/lib/practice";
import { readDate } from "@/lib/search-date";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My slots" };

export default async function SchedulePage({ searchParams }: PageProps<"/dashboard/operator/schedule">) {
  await requireRole("operator");
  const { application } = await fetchFromApi<{ application: Application | null }>("/operator/application");
  if (application?.status !== "approved") redirect("/dashboard/operator");

  const today = dhakaToday();
  const chosen = readDate((await searchParams).from);
  // Days that are over cannot get new slots, so the board starts today at the earliest.
  const from = chosen && chosen > today ? chosen : today;
  const { slots } = await fetchFromApi<{ slots: OwnSlot[] }>(`/slots?from=${from}`);

  return (
    <PageIntro title="My slots" description="Choose a day to see its slots. Patients see every open one at once.">
      <ScheduleBoard key={from} slots={slots} from={from} today={today} fee={application.fee} />
    </PageIntro>
  );
}
