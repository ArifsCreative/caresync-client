import type { Metadata } from "next";
import Link from "next/link";
import { VisitSummary } from "@/components/booking/visit-summary";
import { Rating } from "@/components/doctors/rating";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { InvoiceButton } from "@/components/visits/invoice-button";
import { LiveRefresh } from "@/components/visits/live-refresh";
import { PendingActions } from "@/components/visits/pending-actions";
import { RecordView } from "@/components/visits/record-view";
import { ReviewForm } from "@/components/visits/review-form";
import { VisitBadge } from "@/components/visits/visit-badge";
import type { Appointment } from "@/lib/appointments";
import { getOwnVisit } from "@/lib/own-visit";

export const metadata: Metadata = { title: "Your visit" };

function explain({ status, canPay, attendance, mode, clinic, cancelledBy, payment }: Appointment) {
  switch (status) {
    case "pending":
      return canPay ? "Pay to confirm this visit." : "The slot was not paid for in time, so it is open again.";
    case "cancelled":
      if (cancelledBy !== "admin") return "This booking was cancelled.";
      return payment?.status === "refunded"
        ? "CareSync cancelled this visit and sent your money back."
        : "CareSync had to cancel this visit. Our team is arranging your refund.";
    case "in-progress":
      return "The doctor has started your visit. This page updates by itself.";
    case "completed":
      return "Your visit is complete.";
    case "confirmed":
      if (attendance === "missed") return "The doctor marked this visit as missed. Call the clinic if that is wrong.";
      if (attendance === "arrived") return "You are checked in. The doctor will start soon.";
      return mode === "online"
        ? "Your visit is confirmed. The doctor calls your mobile number at the start time."
        : `Your visit is confirmed. Please come to ${clinic.name} ten minutes early.`;
  }
}

export default async function VisitPage({ params }: PageProps<"/dashboard/patient/appointments/[id]">) {
  const visit = await getOwnVisit((await params).id);
  const { id, doctor, record, review } = visit;
  const base = `/dashboard/patient/appointments/${id}`;

  return (
    <PageIntro title={`Visit with ${doctor.name}`} description={explain(visit)}>
      {visit.status !== "cancelled" && visit.status !== "completed" && <LiveRefresh />}
      <div className="mt-4" aria-live="polite">
        <VisitBadge {...visit} />
      </div>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[24rem_minmax(0,1fr)]">
        <div className="space-y-4">
          <VisitSummary
            doctor={doctor.name}
            clinic={`${visit.clinic.name}, ${visit.clinic.address}`}
            date={visit.date}
            start={visit.start}
            end={visit.end}
            mode={visit.mode}
            fee={visit.fee}
          />
          {visit.canPay && <PendingActions id={id} doctor={doctor.name} />}
          {visit.paymentStatus === "paid" && (
            <div className="flex flex-wrap gap-3">
              <InvoiceButton appointmentId={id} variant="outline" />
              <Button asChild variant="ghost">
                <Link href={`${base}/receipt`}>Payment receipt</Link>
              </Button>
            </div>
          )}
        </div>

        <div className="max-w-2xl min-w-0 space-y-10">
          <section>
            <h2 className="text-2xl font-semibold">What you told the doctor</h2>
            <p className="mt-3 leading-relaxed whitespace-pre-line wrap-anywhere">{visit.symptoms}</p>
          </section>
          {record && (
            <section>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold">Prescription and notes</h2>
                <Button asChild>
                  <Link href={`${base}/prescription`}>Open to download</Link>
                </Button>
              </div>
              <RecordView record={record} />
            </section>
          )}
          {visit.status === "completed" && (
            <section>
              <h2 className="mb-3 text-2xl font-semibold">Your review</h2>
              {review ? (
                <>
                  <Rating rating={review.rating} />
                  <p className="mt-1 leading-relaxed wrap-anywhere">{review.comment}</p>
                </>
              ) : (
                <ReviewForm appointmentId={id} doctor={doctor.name} />
              )}
            </section>
          )}
        </div>
      </div>
    </PageIntro>
  );
}
