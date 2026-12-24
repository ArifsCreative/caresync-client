import type { Metadata } from "next";
import Link from "next/link";
import { ApplicationForm } from "@/components/operator/application-form";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { LiveRefresh } from "@/components/visits/live-refresh";
import type { QueueVisit } from "@/lib/appointments";
import { getClinics, getDepartments } from "@/lib/doctors";
import { formatMoment, plural } from "@/lib/format";
import type { Application } from "@/lib/practice";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Doctor dashboard" };

async function ApplySection({ previous }: { previous: Application | null }) {
  const [departments, clinics] = await Promise.all([getDepartments(), getClinics()]);
  return <ApplicationForm departments={departments} clinics={clinics} previous={previous} />;
}

export default async function OperatorDashboardPage() {
  const user = await requireRole("operator");
  const { application } = await fetchFromApi<{ application: Application | null }>("/operator/application");
  const title = `Hello, ${user.name}`;

  if (!application) {
    return (
      <PageIntro title={title} description="Tell us about your practice. Our team checks it before patients can see you.">
        <ApplySection previous={null} />
      </PageIntro>
    );
  }

  if (application.status === "rejected") {
    return (
      <PageIntro title={title} description="Your application needs a change. Update it below and send it again.">
        <div role="note" className="mt-8 max-w-2xl rounded-md border border-destructive bg-destructive/8 p-4">
          <h2 className="font-semibold">What our team asked for</h2>
          <p className="mt-1 whitespace-pre-line">{application.rejectionReason}</p>
        </div>
        <ApplySection previous={application} />
      </PageIntro>
    );
  }

  if (application.status === "pending") {
    return (
      <PageIntro title={title} description="Your application is with our team. You can open slots once it is approved.">
        <dl className="mt-10 max-w-2xl divide-y border-y">
          {[
            ["Sent", formatMoment(application.submittedAt)],
            ["Department", application.department.name],
            ["Clinic", application.clinic.name],
            ["Registration number", application.registrationNumber],
          ].map(([term, detail]) => (
            <div key={term} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
              <dt className="text-muted-foreground">{term}</dt>
              <dd className="font-medium">{detail}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>
    );
  }

  const { visits } = await fetchFromApi<{ visits: QueueVisit[] }>("/operator/queue");
  const waiting = visits.filter(({ status, attendance }) => status !== "completed" && attendance !== "missed").length;
  const today = waiting > 0 ? `${plural(waiting, "patient")} to see today.` : "No patients are waiting today.";

  return (
    <PageIntro title={title} description={`${today} Open more slots so patients can find a time with you.`}>
      <LiveRefresh />
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/dashboard/operator/queue">Open my queue</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/dashboard/operator/schedule">Manage my slots</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/dashboard/operator/analytics">Analytics and earnings</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={`/doctors/${application.slug}`}>See my public page</Link>
        </Button>
      </div>
    </PageIntro>
  );
}
