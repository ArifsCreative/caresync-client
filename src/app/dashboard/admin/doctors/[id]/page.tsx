import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DecisionPanel } from "@/components/admin/decision-panel";
import { VerifiedBadge } from "@/components/doctors/verified-badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatFee, formatMoment, plural } from "@/lib/format";
import type { ApplicationDetail } from "@/lib/practice";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Review a doctor" };

export default async function ReviewDoctorPage({ params }: PageProps<"/dashboard/admin/doctors/[id]">) {
  await requireRole("admin");
  const { id } = await params;
  if (!/^[a-f\d]{24}$/.test(id)) notFound();
  const { doctor } = await fetchFromApi<{ doctor: ApplicationDetail }>(`/admin/doctors/${id}`);
  const licenceUrl = `/api/admin/doctors/${id}/licence`;

  const facts = [
    ["Email", doctor.email],
    ["Department", doctor.department],
    ["Clinic", `${doctor.clinic}, ${doctor.city}`],
    ["Qualifications", doctor.qualifications],
    ["Registration number", doctor.registrationNumber],
    ["Experience", plural(doctor.experienceYears, "year")],
    ["Usual fee", formatFee(doctor.fee)],
    ["Languages", doctor.languages.join(", ")],
    ["Conditions", doctor.conditions.join(", ")],
    ["Sent", formatMoment(doctor.submittedAt)],
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href={`/dashboard/admin/doctors?status=${doctor.status}`}
        className="text-sm text-muted-foreground hover:text-foreground hover:underline"
      >
        Doctor applications
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{doctor.name}</h1>
        <StatusBadge status={doctor.status} />
        {doctor.verified && <VerifiedBadge />}
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-10">
          {doctor.rejectionReason && (
            <div className="rounded-md border border-destructive bg-destructive/8 p-4">
              <h2 className="font-semibold">Reason for the rejection</h2>
              <p className="mt-1 whitespace-pre-line">{doctor.rejectionReason}</p>
            </div>
          )}
          <section>
            <h2 className="text-2xl font-semibold">Licence</h2>
            {doctor.hasLicence ? (
              <a href={licenceUrl} target="_blank" className="mt-4 block w-fit overflow-hidden rounded-md border">
                {/* eslint-disable-next-line @next/next/no-img-element -- private: it must load with the admin's own login */}
                <img src={licenceUrl} alt={`Licence of ${doctor.name}. Opens in a new tab.`} className="max-h-112" />
              </a>
            ) : (
              <p className="mt-3 text-muted-foreground">
                This is a demo doctor from the sample data, so there is no licence image.
              </p>
            )}
          </section>
          <section>
            <h2 className="text-2xl font-semibold">About their work</h2>
            <p className="mt-3 max-w-2xl leading-relaxed whitespace-pre-line">{doctor.bio}</p>
          </section>
        </div>
        <aside className="space-y-8">
          <DecisionPanel key={`${doctor.status}-${doctor.submittedAt}`} doctor={doctor} />
          <dl className="divide-y border-y">
            {facts.map(([term, detail]) => (
              <div key={term} className="py-3">
                <dt className="text-sm text-muted-foreground">{term}</dt>
                <dd className="mt-0.5 font-medium wrap-anywhere">{detail}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
