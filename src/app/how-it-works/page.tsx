import type { Metadata } from "next";
import Link from "next/link";
import { DayStrip } from "@/components/day-strip";
import { BookingSteps } from "@/components/home/booking-steps";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How It Works",
  description: "How to find a doctor, book a slot, pay and get your consultation on CareSync.",
};

/** A sample afternoon that shows how to read the strip. */
const sampleDay = [
  { start: 10, end: 11, open: false },
  { start: 11, end: 12, open: true },
  { start: 15, end: 16, open: false },
  { start: 16, end: 17, open: true },
  { start: 17, end: 18, open: true },
  { start: 19, end: 20, open: false },
];

const doctorSteps = [
  { title: "Apply", text: "Create a doctor account, describe your work and send a picture of your licence." },
  { title: "Get approved", text: "An admin checks the licence and registration number before patients can find you." },
  { title: "Open slots", text: "Add single visits or a whole session. Two slots can never overlap." },
  { title: "See patients", text: "Your queue shows each paid visit, its symptoms and a form for the prescription." },
];

const questions = [
  {
    question: "What happens if I do not pay in time?",
    answer: "The slot is held for 20 minutes while you pay. After that it opens for other patients, and you can book again.",
  },
  {
    question: "Can I cancel a booking?",
    answer:
      "You can cancel an unpaid booking yourself under My Appointments. For a paid visit, send us a message on the Contact page. If a visit cannot take place because of us or the doctor, we refund it.",
  },
  {
    question: "How does an online visit work?",
    answer: "The doctor calls the mobile number you gave when you booked, at the start time of your slot.",
  },
  {
    question: "Who can read my symptoms and prescription?",
    answer:
      "Only you and the doctor you booked. Admins see that a visit exists, but not what you wrote. SSLCommerz gets your name, email and mobile number for the payment, and nothing about your health.",
  },
  {
    question: "Does CareSync see my card number?",
    answer: "No. You type it on the SSLCommerz page. We only learn whether the payment went through.",
  },
  {
    question: "I do not know which doctor I need. What now?",
    answer:
      "Describe your symptoms to the AI Health Assistant and it suggests a department. It does not replace advice from a doctor. In an emergency, call 999.",
  },
];

export default function HowItWorksPage() {
  return (
    <PageIntro
      title="How CareSync works"
      description="Find a doctor, pick a slot, pay securely and get your consultation."
    >
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">For patients</h2>
        <BookingSteps />
        <Button asChild size="lg" className="mt-8">
          <Link href="/doctors">Find a specialist</Link>
        </Button>
      </section>

      <section className="mt-20 grid items-center gap-x-12 gap-y-8 rounded-lg border bg-card p-5 text-card-foreground sm:p-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div>
          <h2 className="text-2xl font-semibold">Read a doctor&apos;s day at a glance</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Every doctor has a line from morning to night. Lit blocks are open for you. Grey blocks are taken.
          </p>
        </div>
        <DayStrip slots={sampleDay} label="A sample day with three open and three taken slots." />
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold">For doctors</h2>
        <ol className="mt-6 grid gap-x-8 gap-y-8 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctorSteps.map(({ title, text }, index) => (
            <li key={title}>
              <h3 className="text-lg font-semibold">
                {index + 1}. {title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <Button asChild size="lg" variant="outline" className="mt-8">
          <Link href="/register">Join as a doctor</Link>
        </Button>
      </section>

      <section className="mt-20 max-w-3xl">
        <h2 className="text-2xl font-semibold">Common questions</h2>
        <div className="mt-4 divide-y border-y">
          {questions.map(({ question, answer }) => (
            <details key={question} className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">{question}</summary>
              <p className="mt-2 leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-6">
          Something else?{" "}
          <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">
            Ask our support team
          </Link>
          .
        </p>
      </section>
    </PageIntro>
  );
}
