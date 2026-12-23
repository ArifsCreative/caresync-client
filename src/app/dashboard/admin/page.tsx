import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { plural } from "@/lib/format";
import type { ApplicationStatus } from "@/lib/practice";
import { fetchFromApi, requireRole } from "@/lib/session";
import type { UserRole } from "@/lib/user";

export const metadata: Metadata = { title: "Admin dashboard" };

const groups: { role: UserRole; label: string }[] = [
  { role: "patient", label: "Patients" },
  { role: "operator", label: "Doctor accounts" },
  { role: "admin", label: "Admins" },
];

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");
  const { users, doctors } = await fetchFromApi<{
    users: Record<UserRole, number>;
    doctors: Record<ApplicationStatus, number>;
  }>("/admin/overview");

  return (
    <PageIntro title={`Hello, ${user.name}`} description="Everyone who has an account on CareSync today.">
      <dl className="mt-10 grid max-w-2xl divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0 rounded-md border bg-card">
        {groups.map(({ role, label }) => (
          <div key={role} className="p-4 sm:p-6">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold tabular-nums">{users[role]}</dd>
          </div>
        ))}
      </dl>
      <section className="mt-10 flex max-w-2xl flex-wrap items-center justify-between gap-4 rounded-md border bg-card p-4 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold">
            {doctors.pending > 0 ? `${plural(doctors.pending, "doctor")} waiting for approval` : "No doctor is waiting"}
          </h2>
          <p className="text-sm text-muted-foreground">{plural(doctors.approved, "doctor")} listed on the site</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/admin/doctors">Review doctors</Link>
        </Button>
      </section>
    </PageIntro>
  );
}
