import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { UnderConstruction } from "@/components/layout/under-construction";
import { fetchFromApi, requireRole } from "@/lib/session";
import type { UserRole } from "@/lib/user";

export const metadata: Metadata = { title: "Admin dashboard" };

const groups: { role: UserRole; label: string }[] = [
  { role: "patient", label: "Patients" },
  { role: "operator", label: "Doctors" },
  { role: "admin", label: "Admins" },
];

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");
  const { users } = await fetchFromApi<{ users: Record<UserRole, number> }>("/admin/overview");

  return (
    <PageIntro title={`Hello, ${user.name}`} description="Everyone who has an account on CareSync today.">
      <dl className="mt-10 grid max-w-2xl grid-cols-3 divide-x rounded-md border bg-card">
        {groups.map(({ role, label }) => (
          <div key={role} className="p-4 sm:p-6">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold tabular-nums">{users[role]}</dd>
          </div>
        ))}
      </dl>
      <UnderConstruction />
    </PageIntro>
  );
}
