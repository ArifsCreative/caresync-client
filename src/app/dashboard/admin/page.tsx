import type { Metadata } from "next";
import Link from "next/link";
import { BarTable } from "@/components/dashboard/bar-table";
import { Figures } from "@/components/dashboard/figures";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import type { Overview } from "@/lib/admin";
import { formatFee, formatMonth, plural } from "@/lib/format";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");
  const overview = await fetchFromApi<Overview>("/admin/overview");
  const { users, doctors, revenue, toReview, months, activeAppointments, topSpecialties, openTickets } = overview;

  const tasks = [
    {
      title: doctors.pending > 0 ? `${plural(doctors.pending, "doctor")} waiting for approval` : "No doctor is waiting",
      text: `${plural(doctors.approved, "doctor")} listed on the site`,
      href: "/dashboard/admin/doctors",
      action: "Review doctors",
    },
    {
      title: toReview.count > 0 ? `${plural(toReview.count, "payment")} to check` : "No payment needs checking",
      text: toReview.count > 0 ? `${formatFee(toReview.amount)} to confirm or refund` : "Unclear payments appear here",
      href: toReview.count > 0 ? "/dashboard/admin/payments?status=review" : "/dashboard/admin/payments",
      action: "Open payments",
    },
    {
      title: openTickets > 0 ? `${plural(openTickets, "ticket")} waiting for a reply` : "Every ticket has a reply",
      text: "Messages from the contact form",
      href: openTickets > 0 ? "/dashboard/admin/tickets?status=open" : "/dashboard/admin/tickets",
      action: "Open support",
    },
  ];

  return (
    <PageIntro title={`Hello, ${user.name}`} description="What is happening on CareSync, and what needs you.">
      <Figures
        items={[
          { label: "Total revenue", value: formatFee(revenue), note: "Paid visits, without refunds" },
          {
            label: "Total users",
            value: String(users.patient + users.operator + users.admin),
            note: `${plural(users.patient, "patient")}, ${plural(users.operator, "doctor")}, ${plural(users.admin, "admin")}`,
          },
          { label: "Active appointments", value: String(activeAppointments), note: "Paid and still ahead" },
          { label: "Doctors listed", value: String(doctors.approved), note: `${doctors.suspended} suspended` },
        ]}
      />

      <ul className="mt-6 grid gap-6 lg:grid-cols-3">
        {tasks.map(({ title, text, href, action }) => (
          <li key={href} className="flex flex-col items-start justify-between gap-4 rounded-lg border bg-card p-5">
            <div>
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
            <Button asChild variant="outline">
              <Link href={href}>{action}</Link>
            </Button>
          </li>
        ))}
      </ul>

      <div className="mt-12 grid items-start gap-x-12 gap-y-12 lg:grid-cols-2">
        <BarTable
          caption="Revenue by month"
          columns={["Month of payment", "Payments", "Revenue"]}
          rows={months.map((row) => ({
            label: formatMonth(row.month),
            count: row.payments,
            amount: formatFee(row.revenue),
            size: row.revenue,
          }))}
        />
        {topSpecialties.length > 0 ? (
          <BarTable
            caption="Top specialties"
            columns={["Department", "Visits", "Revenue"]}
            rows={topSpecialties.map((row) => ({
              label: row.name,
              count: row.appointments,
              amount: formatFee(row.revenue),
              size: row.appointments,
            }))}
          />
        ) : (
          <section>
            <h2 className="text-xl font-semibold">Top specialties</h2>
            <p className="mt-2 text-muted-foreground">They appear after the first paid visit.</p>
          </section>
        )}
      </div>
    </PageIntro>
  );
}
