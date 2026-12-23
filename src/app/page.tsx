import Link from "next/link";
import { DepartmentCard } from "@/components/departments/department-card";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PatientFeedback } from "@/components/home/patient-feedback";
import { getClinics, getDepartments, getFeaturedReviews, listCities, searchDoctors } from "@/lib/doctors";
import { dhakaToday } from "@/lib/format";

function SectionHeading({ title, href, linkText }: { title: string; href: string; linkText: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      <Link href={href} className="font-semibold text-primary underline-offset-4 hover:underline">
        {linkText}
      </Link>
    </div>
  );
}

export default async function HomePage() {
  const [featured, departments, clinics, reviews] = await Promise.all([
    searchDoctors(new URLSearchParams({ verified: "true", sort: "rating", limit: "3" })),
    getDepartments(),
    getClinics(),
    getFeaturedReviews(),
  ]);
  const today = dhakaToday();
  // The first two are sample figures from the project brief. The other two are counted live.
  const metrics = [
    { value: "10,000+", label: "consultations" },
    { value: "98.4%", label: "patient satisfaction" },
    { value: String(featured.total), label: "verified specialists" },
    { value: String(clinics.length), label: "partner clinics" },
  ];

  return (
    <>
      <Hero specialties={departments.map(({ specialist }) => specialist)} cities={listCities(clinics)} />

      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <SectionHeading title="Top-rated specialists" href="/doctors" linkText="See all doctors" />
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.doctors.map((doctor) => (
            <li key={doctor.slug}>
              <DoctorCard doctor={doctor} today={today} />
            </li>
          ))}
        </ul>
      </section>

      <HowItWorks />

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading title="Browse by department" href="/clinics" linkText="See departments and clinics" />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.slice(0, 6).map((department) => (
            <li key={department.slug}>
              <DepartmentCard department={department} />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-b pb-12 lg:grid-cols-4">
            {metrics.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-display text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
          {reviews.length > 0 && (
            <div className="pt-12">
              <PatientFeedback reviews={reviews} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
