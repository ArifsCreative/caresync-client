import { Phone } from "lucide-react";
import Link from "next/link";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { Button } from "@/components/ui/button";
import type { AssistantReply } from "@/lib/assistant";
import { doctorsHref } from "@/lib/doctor-search";

export function Answer({ answer, today }: { answer: AssistantReply; today: string }) {
  const { reply, urgency, department, doctors, helplines } = answer;

  if (urgency === "emergency") {
    return (
      <div className="rounded-lg border-2 border-destructive bg-destructive/8 p-5">
        <h3 className="text-lg font-semibold">Get help now</h3>
        <p className="mt-2 max-w-prose leading-relaxed whitespace-pre-line">{reply}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {helplines.map(({ name, phone }) => (
            <Button key={phone} asChild variant="destructive" size="lg">
              <a href={`tel:${phone}`}>
                <Phone aria-hidden="true" />
                Call {name}
              </a>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="max-w-prose leading-relaxed whitespace-pre-line">{reply}</p>
      {department && (
        <div className="mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-lg font-semibold">
              {department.name}
              {urgency === "soon" && ": try to be seen in the next day or two"}
            </h3>
            <Link
              href={doctorsHref({ department: department.slug })}
              className="text-sm font-semibold text-primary underline underline-offset-4"
            >
              See all in {department.name}
            </Link>
          </div>
          {doctors.length > 0 ? (
            <ul className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {doctors.map((doctor) => (
                <li key={doctor.slug}>
                  <DoctorCard doctor={doctor} today={today} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted-foreground">No doctor in this department is listed yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
