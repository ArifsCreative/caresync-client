import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { Avatar } from "@/components/ui/avatar";
import { getClinics, listCities } from "@/lib/doctors";
import { plural } from "@/lib/format";

export const metadata: Metadata = {
  title: "About Us",
  description: "The vision and mission of CareSync, our advisers, partner clinics and clinical standards.",
};

const standards = [
  {
    title: "Every doctor is checked",
    text: "An admin compares the licence, qualifications and registration number before a doctor is listed.",
  },
  {
    title: "A booked slot is yours",
    text: "Two patients can never get the same slot. It is held for one person while they pay.",
  },
  {
    title: "Health details stay private",
    text: "Symptoms, prescriptions and notes are for you and the doctor you booked. Admins cannot open them.",
  },
  {
    title: "Reviews come from real visits",
    text: "A patient can review a doctor once, and only after the visit is completed.",
  },
  {
    title: "Fees are clear before you pay",
    text: "Each slot shows its full fee in taka. The doctor cannot change it once you have booked.",
  },
  {
    title: "AI does not diagnose",
    text: "Our assistant suggests a department and sends emergencies to 999. Decisions belong to a doctor.",
  },
];

const advisers = [
  { name: "Prof. Rehana Kabir", role: "Clinical safety", text: "Reviews how we check licences and handle complaints." },
  { name: "Dr. Golam Mostafa Chowdhury", role: "Emergency medicine", text: "Decides which warning signs lead straight to 999." },
  { name: "Dr. Farzana Yeasmin", role: "Child health", text: "Advises on visits for children and what parents should prepare." },
  { name: "Lamia Haque", role: "Patient rights", text: "Speaks for patients on privacy, refunds and plain language." },
];

export default async function AboutPage() {
  const clinics = await getClinics();
  const cities = listCities(clinics);

  return (
    <PageIntro
      title="Good care should not start with a queue"
      description="CareSync shows who can help you, when they are free and what it costs, before you leave home."
    >
      <div className="mt-14 grid gap-x-12 gap-y-10 border-t pt-10 md:grid-cols-2">
        <section>
          <h2 className="text-2xl font-semibold">Our vision</h2>
          <p className="mt-3 text-lg leading-relaxed">
            A Bangladesh where anyone, in any district, can see the right specialist within days and knows the fee in
            advance.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Our mission</h2>
          <p className="mt-3 text-lg leading-relaxed">
            We put checked doctors, their open hours and secure payment in one place, and keep each patient&apos;s
            prescriptions together afterwards.
          </p>
        </section>
      </div>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold">Our clinical standards</h2>
        <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {standards.map(({ title, text }) => (
            <div key={title} className="border-t-2 border-primary pt-4">
              <dt className="font-display text-lg font-semibold">{title}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold">Healthcare advisory team</h2>
        <p className="mt-1 text-muted-foreground">Sample profiles, because this is a demo site.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {advisers.map(({ name, role, text }) => (
            <li key={name} className="flex gap-4 rounded-lg border bg-card p-5 text-card-foreground">
              <Avatar name={name.replace(/^(Prof|Dr)\. /, "")} src={null} className="size-14 text-lg" />
              <div>
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="text-sm font-semibold text-primary">{role}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="text-2xl font-semibold">
            {plural(clinics.length, "partner clinic")} in {plural(cities.length, "city", "cities")}
          </h2>
          <Link href="/clinics" className="font-semibold text-primary underline-offset-4 hover:underline">
            See clinics and departments
          </Link>
        </div>
        <dl className="mt-5 divide-y border-y">
          {cities.map((city) => (
            <div key={city} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <dt className="font-display text-lg font-semibold">{city}</dt>
              <dd className="leading-relaxed">
                {clinics
                  .filter((clinic) => clinic.city === city)
                  .map(({ name }) => name)
                  .join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </PageIntro>
  );
}
