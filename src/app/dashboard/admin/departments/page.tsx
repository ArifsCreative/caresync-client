import type { Metadata } from "next";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { DepartmentForm } from "@/components/admin/department-form";
import { PageIntro } from "@/components/layout/page-intro";
import { getDepartments } from "@/lib/doctors";
import { plural } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Departments" };

export default async function DepartmentsPage() {
  await requireRole("admin");
  const departments = await getDepartments();
  return (
    <PageIntro title="Departments" description="The specialties patients browse and doctors join.">
      <div className="mt-8">
        <DepartmentForm />
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {departments.map((department) => (
          <li key={department.slug} className="flex flex-col rounded-lg border bg-card p-5 text-card-foreground">
            <h2 className="text-lg font-semibold wrap-anywhere">{department.name}</h2>
            <p className="text-sm text-muted-foreground">
              {department.specialist}, {plural(department.doctorCount, "doctor")} listed
            </p>
            <p className="mt-3 text-sm leading-relaxed wrap-anywhere">{department.description}</p>
            <p className="mt-3 text-sm wrap-anywhere text-muted-foreground">{department.conditions.join(", ")}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <DepartmentForm department={department} />
              {department.doctorCount === 0 && (
                <ConfirmAction
                  label="Remove"
                  ariaLabel={`Remove ${department.name}`}
                  title={`Remove ${department.name}?`}
                  description="Patients can no longer browse it. A department that still has doctors cannot be removed."
                  confirm="Remove department"
                  request={{ path: `/admin/departments/${department.slug}`, method: "DELETE" }}
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </PageIntro>
  );
}
