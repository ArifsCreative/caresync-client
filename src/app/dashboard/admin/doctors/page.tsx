import type { Metadata } from "next";
import Link from "next/link";
import { Pagination } from "@/components/doctors/pagination";
import { PageIntro } from "@/components/layout/page-intro";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatMoment } from "@/lib/format";
import { type ApplicationRow, type ApplicationStatus, statusLabels } from "@/lib/practice";
import { fetchFromApi, requireRole } from "@/lib/session";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Doctors" };

const statuses: ApplicationStatus[] = ["pending", "approved", "rejected", "suspended"];
const emptyText: Record<ApplicationStatus, string> = {
  pending: "Nobody is waiting. New applications appear here.",
  approved: "No doctor is approved yet.",
  rejected: "No application has been rejected.",
  suspended: "No doctor is suspended.",
};

interface DoctorList {
  doctors: ApplicationRow[];
  counts: Record<ApplicationStatus, number>;
  page: number;
  pages: number;
}

export default async function DoctorApplicationsPage({ searchParams }: PageProps<"/dashboard/admin/doctors">) {
  await requireRole("admin");
  const params = await searchParams;
  const status = statuses.find((item) => item === params.status) ?? "pending";
  const pageNumber = /^[1-9]\d{0,3}$/.test(String(params.page)) ? Number(params.page) : 1;
  const { doctors, counts, page, pages } = await fetchFromApi<DoctorList>(
    `/admin/doctors?status=${status}&page=${pageNumber}`,
  );
  const hrefFor = (number: number) => `/dashboard/admin/doctors?status=${status}&page=${number}`;

  return (
    <PageIntro title="Doctors" description="Check each licence before patients can book the doctor.">
      <nav aria-label="Application status" className="mt-10 flex gap-1 overflow-x-auto border-b">
        {statuses.map((item) => (
          <Link
            key={item}
            href={`/dashboard/admin/doctors?status=${item}`}
            aria-current={item === status ? "page" : undefined}
            className={cn(
              "border-b-2 border-transparent px-3 py-2.5 whitespace-nowrap -outline-offset-2 text-sm font-semibold text-muted-foreground hover:text-foreground",
              item === status && "border-primary text-foreground",
            )}
          >
            {statusLabels[item]} <span className="tabular-nums">({counts[item]})</span>
          </Link>
        ))}
      </nav>

      {doctors.length > 0 ? (
        <ul className="divide-y">
          {doctors.map((doctor) => (
            <li key={doctor.id}>
              <Link
                href={`/dashboard/admin/doctors/${doctor.id}`}
                className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-1 px-3 py-4 hover:bg-accent/60 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1fr)_6rem] md:items-center"
              >
                <span>
                  <span className="block font-semibold">{doctor.name}</span>
                  <span className="block truncate text-sm text-muted-foreground">{doctor.email}</span>
                </span>
                <span className="text-sm">
                  <span className="block">{doctor.department}</span>
                  <span className="block text-muted-foreground">
                    {doctor.clinic}, {doctor.city}
                  </span>
                </span>
                <span className="text-sm text-muted-foreground">Sent {formatMoment(doctor.submittedAt)}</span>
                <span className="md:text-right">
                  <StatusBadge status={doctor.status} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-10 text-muted-foreground">
          {counts[status] > 0 ? "There is nothing on this page." : emptyText[status]}
        </p>
      )}
      <Pagination page={page} pages={pages} hrefFor={hrefFor} />
    </PageIntro>
  );
}
