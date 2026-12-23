import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaymentResult, type PaymentOutcome } from "@/components/booking/payment-result";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import type { Appointment } from "@/lib/appointments";
import { fetchFromApi, requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Payment" };

const outcomes: PaymentOutcome[] = ["success", "fail", "cancel"];

/** SSLCommerz sends the patient back to /payment/success, /payment/fail or /payment/cancel. */
export default async function PaymentPage({ params, searchParams }: PageProps<"/payment/[result]">) {
  const { result } = await params;
  const { booking } = await searchParams;
  const outcome = outcomes.find((item) => item === result);
  if (!outcome) notFound();

  if (typeof booking !== "string" || !/^[a-f\d]{24}$/.test(booking)) {
    return (
      <PageIntro
        title="We could not match this payment"
        description="Open your appointments to see whether your visit is confirmed. Please do not pay twice."
      >
        <Button asChild size="lg" className="mt-8">
          <Link href="/dashboard/patient/appointments">My appointments</Link>
        </Button>
      </PageIntro>
    );
  }

  const user = await requireUser(`/payment/${outcome}?booking=${booking}`);
  if (user.role !== "patient") notFound();
  const { appointment } = await fetchFromApi<{ appointment: Appointment }>(`/appointments/${booking}`);
  return <PaymentResult outcome={outcome} initial={appointment} />;
}
