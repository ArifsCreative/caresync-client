import type { Metadata } from "next";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { ListFilters } from "@/components/admin/list-filters";
import { Pagination } from "@/components/doctors/pagination";
import { PageIntro } from "@/components/layout/page-intro";
import { VisitBadge } from "@/components/visits/visit-badge";
import type { AdminPage, Booking } from "@/lib/admin";
import { formatFee, formatLongDate, formatTime, modeLabels, plural } from "@/lib/format";
import { readListParams } from "@/lib/list-params";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Bookings" };

const statuses = [
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export default async function BookingsPage({ searchParams }: PageProps<"/dashboard/admin/bookings">) {
  await requireRole("admin");
  const { values, page, queryFor } = readListParams(await searchParams, { status: statuses.map(({ value }) => value) });
  const { bookings, total, pages } = await fetchFromApi<AdminPage & { bookings: Booking[] }>(
    `/admin/bookings?${queryFor(page)}`,
  );

  return (
    <PageIntro
      title="Bookings"
      description="Every visit on the site. Symptoms and prescriptions stay between the patient and the doctor."
    >
      <ListFilters
        action="/dashboard/admin/bookings"
        q={values.q}
        placeholder="Patient or doctor"
        selects={[{ name: "status", label: "Status", value: values.status, options: statuses }]}
      />
      <p className="mt-6 text-sm text-muted-foreground">{plural(total, "booking")}</p>
      <ul className="mt-3 divide-y rounded-lg border bg-card text-card-foreground">
        {bookings.map((booking) => (
          <li
            key={booking.id}
            className="grid gap-x-6 gap-y-3 p-4 md:min-h-24 md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)_7rem_8rem] md:items-center"
          >
            <div>
              <p className="font-semibold">{formatLongDate(booking.date)}</p>
              <p className="text-sm text-muted-foreground">
                {formatTime(booking.start)}, {modeLabels[booking.mode].toLowerCase()}
              </p>
            </div>
            <div className="min-w-0 wrap-anywhere">
              <p className="font-semibold">{booking.patient.name}</p>
              <p className="text-sm text-muted-foreground">{booking.patient.email}</p>
            </div>
            <div className="min-w-0 wrap-anywhere">
              <p className="font-semibold">{booking.doctor}</p>
              <p className="text-sm text-muted-foreground">{booking.clinic}</p>
            </div>
            <div>
              <VisitBadge {...booking} />
              <p className="mt-1.5 text-sm tabular-nums">
                {formatFee(booking.fee)}, {booking.paymentStatus}
              </p>
            </div>
            {booking.status === "confirmed" && (
              <ConfirmAction
                className="justify-self-start"
                label="Cancel visit"
                ariaLabel={`Cancel the visit of ${booking.patient.name} with ${booking.doctor}`}
                title="Cancel this paid visit?"
                description={`${booking.patient.name} loses the visit with ${booking.doctor}, and ${formatFee(booking.fee)} moves to Payments for a refund. Tell the patient yourself, because CareSync does not send emails.`}
                confirm="Cancel visit"
                request={{ path: `/admin/bookings/${booking.id}/cancel`, method: "POST" }}
              />
            )}
          </li>
        ))}
        {bookings.length === 0 && <li className="p-5 text-muted-foreground">No booking matches this search.</li>}
      </ul>
      <Pagination
        page={page}
        pages={pages}
        label="Pages of bookings"
        hrefFor={(number) => `/dashboard/admin/bookings?${queryFor(number)}`}
      />
    </PageIntro>
  );
}
