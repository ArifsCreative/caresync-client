import type { Metadata } from "next";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { ListFilters } from "@/components/admin/list-filters";
import { Figures } from "@/components/dashboard/figures";
import { Pagination } from "@/components/doctors/pagination";
import { PageIntro } from "@/components/layout/page-intro";
import { PaymentBadge } from "@/components/ui/payment-badge";
import type { AdminPage, ReviewReason, Transaction } from "@/lib/admin";
import type { PaymentStatus } from "@/lib/appointments";
import { formatFee, formatMoment, plural } from "@/lib/format";
import { readListParams } from "@/lib/list-params";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Payments" };

const statuses: { value: PaymentStatus; label: string }[] = [
  { value: "review", label: "Being checked" },
  { value: "paid", label: "Paid" },
  { value: "refunded", label: "Refunded" },
  { value: "unpaid", label: "Not paid" },
  { value: "failed", label: "Failed" },
  { value: "cancelled", label: "Cancelled" },
];

const reasons: Record<ReviewReason, string> = {
  risky: "SSLCommerz marked this payment as risky. Check it in the SSLCommerz panel, then accept or refund it.",
  "slot-taken": "The money came after the slot went to someone else. Refund it.",
  cancelled: "The patient had already cancelled the booking. Refund it.",
  "paid-twice": "The patient paid twice for one visit. Refund this payment.",
  "visit-cancelled": "An admin cancelled this paid visit. Refund it.",
};

type Totals = Record<PaymentStatus, { count: number; amount: number }>;

export default async function PaymentsPage({ searchParams }: PageProps<"/dashboard/admin/payments">) {
  await requireRole("admin");
  const { values, page, queryFor } = readListParams(await searchParams, { status: statuses.map(({ value }) => value) });
  const { payments, totals, total, pages } = await fetchFromApi<
    AdminPage & { payments: Transaction[]; totals: Totals }
  >(`/admin/payments?${queryFor(page)}`);
  const summary = (label: string, status: PaymentStatus) => ({
    label,
    value: formatFee(totals[status].amount),
    note: plural(totals[status].count, "payment"),
  });

  return (
    <PageIntro title="Payments" description="Every payment made through SSLCommerz, and the ones that need a decision.">
      <Figures
        items={[
          summary("Paid", "paid"),
          summary("Being checked", "review"),
          summary("Refunded", "refunded"),
          {
            label: "Not completed",
            value: String(totals.unpaid.count + totals.failed.count + totals.cancelled.count),
            note: "No money was received",
          },
        ]}
      />
      <ListFilters
        action="/dashboard/admin/payments"
        q={values.q}
        placeholder="Transaction number or patient"
        selects={[{ name: "status", label: "Status", value: values.status, options: statuses }]}
      />
      <p className="mt-6 text-sm text-muted-foreground">{plural(total, "payment")}</p>
      <ul className="mt-3 divide-y rounded-lg border bg-card text-card-foreground">
        {payments.map((payment) => (
          <li key={payment.id} className="p-4">
            <div className="grid gap-x-6 gap-y-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_7rem_7.5rem] md:items-center">
              <div className="min-w-0">
                <p className="font-medium break-all">{payment.transactionId}</p>
                <p className="text-sm text-muted-foreground">
                  {formatMoment(payment.date)}
                  {payment.method && `, ${payment.method}`}
                </p>
                {payment.bankTransactionId && (
                  <p className="text-sm break-all text-muted-foreground">Bank number {payment.bankTransactionId}</p>
                )}
              </div>
              <div className="min-w-0 wrap-anywhere">
                <p className="font-semibold">{payment.patient.name}</p>
                <p className="text-sm text-muted-foreground">For {payment.doctor}</p>
              </div>
              <p className="text-lg font-semibold tabular-nums md:text-right">{formatFee(payment.amount)}</p>
              <div>
                <PaymentBadge status={payment.status} />
              </div>
            </div>
            {payment.status === "review" && payment.reviewReason && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-md bg-muted p-4">
                <p className="max-w-xl text-sm">{reasons[payment.reviewReason]}</p>
                <div className="flex flex-wrap gap-2">
                  {payment.reviewReason === "risky" && (
                    <ConfirmAction
                      label="Accept payment"
                      ariaLabel={`Accept payment ${payment.transactionId}`}
                      title="Accept this payment?"
                      description={`The visit of ${payment.patient.name} is confirmed. Do this only after you checked the payment in the SSLCommerz panel.`}
                      confirm="Accept payment"
                      harmless
                      request={{ path: `/admin/payments/${payment.id}`, method: "PATCH", body: { action: "accept" } }}
                    />
                  )}
                  <ConfirmAction
                    label="Record refund"
                    ariaLabel={`Record a refund for ${payment.transactionId}`}
                    title="Record a refund"
                    description={`First send ${formatFee(payment.amount)} back in the SSLCommerz panel. This button moves no money. It only notes that you did it.`}
                    confirm="Record refund"
                    harmless
                    input={{
                      name: "reference",
                      label: "Refund reference from SSLCommerz",
                      placeholder: "The number shown after the refund",
                      minLength: 4,
                      maxLength: 80,
                    }}
                    request={{ path: `/admin/payments/${payment.id}`, method: "PATCH", body: { action: "refunded" } }}
                  />
                </div>
              </div>
            )}
            {payment.refundedAt && (
              <p className="mt-3 text-sm wrap-anywhere text-muted-foreground">
                Refunded {formatMoment(payment.refundedAt)}, reference {payment.refundReference}
              </p>
            )}
          </li>
        ))}
        {payments.length === 0 && <li className="p-5 text-muted-foreground">No payment matches this search.</li>}
      </ul>
      <Pagination
        page={page}
        pages={pages}
        label="Pages of payments"
        hrefFor={(number) => `/dashboard/admin/payments?${queryFor(number)}`}
      />
    </PageIntro>
  );
}
