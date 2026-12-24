import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/ui/payment-badge";
import { InvoiceButton } from "@/components/visits/invoice-button";
import type { PaymentRow } from "@/lib/appointments";
import { formatFee, formatMoment } from "@/lib/format";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Payment history" };

export default async function PaymentsPage() {
  await requireRole("patient");
  const { payments } = await fetchFromApi<{ payments: PaymentRow[] }>("/payments");

  return (
    <PageIntro title="Payment history" description="Every payment you started, with a receipt for each paid visit.">
      {payments.length > 0 ? (
        <ul className="mt-10 divide-y rounded-lg border bg-card text-card-foreground">
          {payments.map((payment) => (
            <li
              key={payment.transactionId}
              className="grid gap-x-6 gap-y-3 p-4 sm:p-5 md:grid-cols-[minmax(0,1fr)_7rem_7.5rem_12.5rem] md:items-center"
            >
              <div className="min-w-0">
                <p className="font-semibold wrap-anywhere">{payment.doctor}</p>
                <p className="text-sm text-muted-foreground">
                  {formatMoment(payment.date)}
                  {payment.method && `, ${payment.method}`}
                </p>
                <p className="text-sm break-all text-muted-foreground">{payment.transactionId}</p>
              </div>
              <p className="text-lg font-semibold tabular-nums md:text-right">{formatFee(payment.amount)}</p>
              <div>
                <PaymentBadge status={payment.status} />
              </div>
              {payment.status === "paid" && (
                <div className="flex flex-wrap gap-2 md:justify-end">
                  <InvoiceButton
                    appointmentId={payment.appointmentId}
                    variant="outline"
                    aria-label={`Download invoice for ${payment.transactionId}`}
                  >
                    PDF
                  </InvoiceButton>
                  <Button asChild variant="ghost">
                    <Link
                      href={`/dashboard/patient/appointments/${payment.appointmentId}/receipt`}
                      aria-label={`Receipt for ${payment.transactionId}`}
                    >
                      Receipt
                    </Link>
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-muted-foreground">You have not made a payment yet.</p>
      )}
    </PageIntro>
  );
}
