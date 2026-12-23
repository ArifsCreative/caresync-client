import type { Metadata } from "next";
import Link from "next/link";
import { DoctorFilters } from "@/components/doctors/doctor-filters";
import { DoctorRow } from "@/components/doctors/doctor-row";
import { Pagination } from "@/components/doctors/pagination";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { doctorsHref, readFilters, readPage, toQuery } from "@/lib/doctor-search";
import { getClinics, getDepartments, listCities, searchDoctors } from "@/lib/doctors";
import { dhakaToday, plural } from "@/lib/format";

export const metadata: Metadata = {
  title: "Find Specialists",
  description: "Search doctors by department, condition, city and fee, and see who has an open slot.",
};

export default async function DoctorsPage({ searchParams }: PageProps<"/doctors">) {
  const params = await searchParams;
  const filters = readFilters(params);
  const [results, departments, clinics] = await Promise.all([
    searchDoctors(toQuery(filters, readPage(params))),
    getDepartments(),
    getClinics(),
  ]);
  const { doctors, total, page, pages } = results;
  const today = dhakaToday();

  return (
    <PageIntro
      title="Find a specialist"
      description="Compare doctors by the hours they are really free. Yellow marks an open slot."
    >
      <DoctorFilters
        filters={filters}
        departments={departments.map(({ slug, name }) => ({ value: slug, label: name }))}
        cities={listCities(clinics).map((city) => ({ value: city, label: city }))}
      >
        <p role="status" className="mb-4 text-sm text-muted-foreground">
          {plural(total, "doctor")} found{pages > 1 && `, page ${page} of ${pages}`}
        </p>
        {doctors.length > 0 ? (
          <ul className="space-y-4">
            {doctors.map((doctor) => (
              <DoctorRow key={doctor.slug} doctor={doctor} today={today} />
            ))}
          </ul>
        ) : (
          <div className="rounded-lg border bg-card px-6 py-12">
            <h2 className="text-xl font-semibold">
              {total > 0 ? "There is nothing on this page" : "No doctor matches all of these filters"}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {total > 0 ? "Go back to the first page of results." : "Try a wider fee range, another city or fewer words."}
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href={total > 0 ? doctorsHref(filters) : "/doctors"}>
                {total > 0 ? "First page" : "Clear all filters"}
              </Link>
            </Button>
          </div>
        )}
        <Pagination page={page} pages={pages} hrefFor={(number) => doctorsHref(filters, number)} />
      </DoctorFilters>
    </PageIntro>
  );
}
