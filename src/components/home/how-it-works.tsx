import Link from "next/link";
import { BookingSteps } from "./booking-steps";

export function HowItWorks() {
  return (
    <section className="border-y bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="text-3xl font-bold tracking-tight">How CareSync works</h2>
          <Link href="/how-it-works" className="font-semibold text-primary underline-offset-4 hover:underline">
            Read more about booking
          </Link>
        </div>
        <BookingSteps />
      </div>
    </section>
  );
}
