"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import type { Appointment } from "@/lib/appointments";
import { startPayment } from "./start-payment";
import { VisitSummary } from "./visit-summary";

export type PaymentOutcome = "success" | "fail" | "cancel";

/** How long to wait before each new look at the payment, in milliseconds. */
const RECHECK_DELAYS = [1500, 4000, 8000];

/** Chooses the words from what the server knows. The page address only says which button the patient pressed. */
function describe(outcome: PaymentOutcome, booking: Appointment, checking: boolean) {
  if (booking.paymentStatus === "paid") {
    return { title: "Your visit is confirmed", text: "The payment went through and the slot is yours." };
  }
  if (booking.payment?.status === "review") {
    return {
      title: "We received your payment, but could not confirm the visit",
      text: "Our team will check it and contact you about the visit or a refund. Please do not pay again.",
    };
  }
  if (booking.payment?.status === "refunded") {
    return { title: "Your payment was refunded", text: "The money goes back to the card or wallet you paid with." };
  }
  if (booking.status === "cancelled") {
    return { title: "This booking has ended", text: "The slot was held for too long without a payment." };
  }
  if (outcome === "success") {
    return checking
      ? { title: "Checking your payment", text: "This usually takes a few seconds. Please keep this page open." }
      : {
          title: "We cannot see your payment yet",
          text: "If money has left your account, check again in a few minutes. Please do not pay twice.",
        };
  }
  return outcome === "fail"
    ? { title: "The payment did not go through", text: "Your slot is still held for a short time. You can try again." }
    : { title: "You cancelled the payment", text: "Your slot is still held for a short time, in case you change your mind." };
}

export function PaymentResult({ outcome, initial }: { outcome: PaymentOutcome; initial: Appointment }) {
  const [booking, setBooking] = useState(initial);
  const [tries, setTries] = useState(0);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const undecided = booking.status === "pending" && booking.payment?.status !== "review";
  const checking = undecided && outcome === "success" && tries < RECHECK_DELAYS.length;

  useEffect(() => {
    if (!checking) return;
    const timer = setTimeout(async () => {
      try {
        const { data } = await api<{ appointment: Appointment }>("/payments/check", {
          method: "POST",
          body: { appointmentId: booking.id },
        });
        setBooking(data.appointment);
      } catch {
        // The next try, or the button below, asks again.
      }
      setTries((count) => count + 1);
    }, RECHECK_DELAYS[tries]);
    return () => clearTimeout(timer);
  }, [checking, tries, booking.id]);

  async function run(action: () => Promise<void>) {
    setPending(true);
    setMessage(null);
    try {
      await action();
    } catch (error) {
      setPending(false);
      if (!(error instanceof ApiError)) throw error;
      setMessage(error.message);
    }
  }

  const checkAgain = () =>
    run(async () => {
      const { data } = await api<{ appointment: Appointment }>("/payments/check", {
        method: "POST",
        body: { appointmentId: booking.id },
      });
      setBooking(data.appointment);
      if (data.appointment.status === "pending") setMessage("SSLCommerz does not show a payment yet.");
      setPending(false);
    });

  const { title, text } = describe(outcome, booking, checking);
  return (
    <div aria-live="polite">
      <PageIntro title={title} description={text}>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[24rem_minmax(0,1fr)]">
          <VisitSummary
            doctor={booking.doctor.name}
            clinic={booking.clinic.name}
            date={booking.date}
            start={booking.start}
            end={booking.end}
            mode={booking.mode}
            fee={booking.fee}
          />
          <div className="space-y-5">
            {booking.payment?.paidAt && (
              <p>
                <span className="block text-sm text-muted-foreground">Transaction number</span>
                <span className="font-medium break-all">{booking.payment.transactionId}</span>
              </p>
            )}
            {message && <FormMessage>{message}</FormMessage>}
            <div className="flex flex-wrap gap-3">
              {undecided && outcome === "success" && !checking && (
                <Button size="lg" disabled={pending} onClick={() => void checkAgain()}>
                  Check again
                </Button>
              )}
              {undecided && outcome !== "success" && (
                <>
                  <Button size="lg" disabled={pending} onClick={() => void run(() => startPayment(booking.id))}>
                    {pending ? "One moment" : "Try the payment again"}
                  </Button>
                  <Button size="lg" variant="outline" disabled={pending} onClick={() => void checkAgain()}>
                    I have paid
                  </Button>
                </>
              )}
              {booking.status === "cancelled" && booking.payment?.status !== "review" && (
                <Button asChild size="lg">
                  <Link href={`/doctors/${booking.doctor.slug}#slots`}>Choose another slot</Link>
                </Button>
              )}
              {!undecided && (
                <Button asChild size="lg" variant="outline">
                  <Link href="/dashboard/patient/appointments">My appointments</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </PageIntro>
    </div>
  );
}
