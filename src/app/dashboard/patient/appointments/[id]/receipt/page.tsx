import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InvoiceButton } from "@/components/visits/invoice-button";
import { PaperPage } from "@/components/visits/paper-page";
import { formatFee, formatMoment } from "@/lib/format";
import { getOwnVisit } from "@/lib/own-visit";

export const metadata: Metadata = { title: "Payment receipt" };

export default async function ReceiptPage({ params }: PageProps<"/dashboard/patient/appointments/[id]/receipt">) {
  const visit = await getOwnVisit((await params).id, "/receipt");
  const { payment } = visit;
  if (visit.paymentStatus !== "paid" || !payment?.paidAt) notFound();
  const rows = [
    ["Transaction number", payment.transactionId],
    ["Paid on", formatMoment(payment.paidAt)],
    ["Paid with", payment.method ?? "SSLCommerz"],
    ["Consultation fee", formatFee(visit.fee)],
  ];
  return (
    <PaperPage
      title="Payment receipt"
      visit={visit}
      download={<InvoiceButton appointmentId={visit.id} size="lg" />}
    >
      <dl className="divide-y">
        {rows.map(([term, detail]) => (
          <div key={term} className="flex flex-wrap justify-between gap-x-6 py-3">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="font-medium break-all">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 flex items-baseline justify-between gap-6 border-t-2 border-foreground pt-4 text-xl font-bold">
        <span>Paid in full</span>
        <span className="tabular-nums">{formatFee(payment.amount)}</span>
      </p>
    </PaperPage>
  );
}
