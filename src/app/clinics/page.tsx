import type { Metadata } from "next";
import Link from "next/link";
import { DepartmentCard } from "@/components/departments/department-card";
import { PageIntro } from "@/components/layout/page-intro";
import { doctorsHref } from "@/lib/doctor-search";
import { getClinics, getDepartments, listCities } from "@/lib/doctors";
import { plural } from "@/lib/format";

export const metadata: Metadata = {
  title: "Clinics & Departments",
  description: "The departments and partner clinics you can book through CareSync.",
};

export default async function ClinicsPage() {
  const [departments, clinics] = await Promise.all([getDepartments(), getClinics()]);

  return (
    <PageIntro
      title="Clinics and departments"
      description="Start with the kind of care you need, or with a clinic close to you."
    >
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Departments</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <li key={department.slug}>
              <DepartmentCard department={department} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Partner clinics</h2>
        <div className="mt-5 border-t">
          {listCities(clinics).map((city) => (
            <div key={city} className="grid gap-x-8 gap-y-3 border-b py-6 lg:grid-cols-[12rem_minmax(0,1fr)]">
              <div>
                <h3 className="text-xl font-semibold">{city}</h3>
                <Link
                  href={doctorsHref({ city })}
                  className="mt-1 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  See doctors in {city}
                </Link>
              </div>
              <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
                {clinics
                  .filter((clinic) => clinic.city === city)
                  .map((clinic) => (
                    <li key={clinic.slug}>
                      <h4 className="font-semibold">{clinic.name}</h4>
                      <p className="text-sm text-muted-foreground">{clinic.address}</p>
                      <p className="mt-2 text-sm leading-relaxed">{clinic.description}</p>
                      <p className="mt-2 text-sm font-semibold">{plural(clinic.doctorCount, "doctor")}</p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageIntro>
  );
}
