import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import type { Appointment } from "@/lib/appointments";
import { formatLongDate, formatTime, modeLabels } from "@/lib/format";
import { PrintButton } from "./print-button";

interface PaperPageProps {
  title: string;
  visit: Appointment;
  /** A better way to keep this page than printing it. */
  download?: ReactNode;
  children: ReactNode;
}

/** A receipt or prescription on one sheet. Printing leaves out everything around the sheet. */
export function PaperPage({ title, visit, download, children }: PaperPageProps) {
  const people = [
    { term: "Patient", detail: visit.patient.name, extra: visit.patient.phone },
    {
      term: "Doctor",
      detail: visit.doctor.name,
      extra: `${visit.doctor.qualifications}. Registration ${visit.doctor.registrationNumber}`,
    },
    {
      term: "Visit",
      detail: `${formatLongDate(visit.date)}, ${formatTime(visit.start)}`,
      extra: modeLabels[visit.mode],
    },
    { term: "Clinic", detail: visit.clinic.name, extra: visit.clinic.address },
  ];
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 print:max-w-none print:p-0">
      <div className="mb-6 print:hidden">
        <div className="flex flex-wrap gap-3">
          {download}
          <PrintButton variant={download ? "outline" : "default"} />
          <Button asChild size="lg" variant="outline">
            <Link href={`/dashboard/patient/appointments/${visit.id}`}>Back to the visit</Link>
          </Button>
        </div>
        {!download && (
          <p className="mt-3 text-sm text-muted-foreground">
            Choose &ldquo;Save as PDF&rdquo; as the printer to keep a file.
          </p>
        )}
      </div>
      <article className="paper rounded-lg border bg-card p-6 text-foreground sm:p-10 print:rounded-none print:border-0 print:p-0">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
          <Logo />
          <h1 className="text-2xl font-bold">{title}</h1>
        </header>
        <dl className="grid gap-5 border-b py-6 sm:grid-cols-2 print:grid-cols-2">
          {people.map(({ term, detail, extra }) => (
            <div key={term}>
              <dt className="text-sm text-muted-foreground">{term}</dt>
              <dd className="font-semibold wrap-anywhere">{detail}</dd>
              <dd className="text-sm wrap-anywhere">{extra}</dd>
            </div>
          ))}
        </dl>
        <div className="py-6">{children}</div>
        <footer className="border-t pt-4 text-sm text-muted-foreground">
          CareSync is a demo site. This page is a sample and not a real medical or payment document.
        </footer>
      </article>
    </div>
  );
}
