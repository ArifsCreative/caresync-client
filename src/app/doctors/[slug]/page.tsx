import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { Rating } from "@/components/doctors/rating";
import { SaveButton } from "@/components/doctors/save-button";
import { VerifiedBadge } from "@/components/doctors/verified-badge";
import { WeekBoard } from "@/components/doctors/week-board";
import { Avatar } from "@/components/ui/avatar";
import { doctorsHref } from "@/lib/doctor-search";
import { getDoctor } from "@/lib/doctors";
import { dhakaToday, formatFee, modeLabels, plural } from "@/lib/format";

const loadDoctor = cache(getDoctor);

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const doctor = await loadDoctor((await params).slug);
  return {
    title: `${doctor.name}, ${doctor.specialist}`,
    description: `${doctor.specialist} at ${doctor.clinic.name}, ${doctor.city}. See this week’s open slots.`,
  };
}

export default async function DoctorPage({ params }: PageProps<"/doctors/[slug]">) {
  const doctor = await loadDoctor((await params).slug);
  const facts = [
    { term: "Consultation fee", detail: formatFee(doctor.fee) },
    { term: "Visit type", detail: doctor.modes.map((mode) => modeLabels[mode]).join(", ") },
    { term: "Experience", detail: plural(doctor.experienceYears, "year") },
    { term: "Languages", detail: doctor.languages.join(", ") },
    { term: "Registration number", detail: doctor.registrationNumber },
    { term: "Clinic", detail: `${doctor.clinic.name}, ${doctor.address}` },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/doctors" className="hover:text-foreground hover:underline">
          Find Specialists
        </Link>
        <span aria-hidden="true"> / </span>
        <Link
          href={doctorsHref({ department: doctor.department.slug })}
          className="hover:text-foreground hover:underline"
        >
          {doctor.department.name}
        </Link>
      </nav>

      <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        <Avatar name={doctor.name.replace(/^Dr\.\s*/, "")} src={doctor.avatarUrl} className="size-24 text-3xl" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{doctor.name}</h1>
          <p className="mt-1 text-lg text-muted-foreground">
            {doctor.specialist}. {doctor.qualifications}
          </p>
          <div className="mt-2 flex items-center gap-4">
            <Rating rating={doctor.rating} reviewCount={doctor.reviewCount} />
            {doctor.verified && <VerifiedBadge />}
          </div>
        </div>
        <SaveButton slug={doctor.slug} name={doctor.name} labelled className="self-start sm:ml-auto" />
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-12">
          <section id="slots" className="scroll-mt-24">
            <h2 className="mb-4 text-2xl font-semibold">Open slots this week</h2>
            <WeekBoard slug={doctor.slug} week={doctor.week} today={dhakaToday()} />
          </section>

          <section>
            <h2 className="text-2xl font-semibold">About</h2>
            <p className="mt-3 max-w-2xl leading-relaxed">{doctor.bio}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">What patients say</h2>
            {doctor.reviews.length > 0 ? (
              <ul className="mt-2 max-w-2xl divide-y">
                {doctor.reviews.map((review) => (
                  <li key={review.id} className="py-5">
                    <p className="leading-relaxed">{review.comment}</p>
                    <p className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
                      <Rating rating={review.rating} />
                      {review.patient}
                      <time dateTime={review.date}>
                        {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(
                          new Date(review.date),
                        )}
                      </time>
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-muted-foreground">No reviews yet.</p>
            )}
          </section>
        </div>

        <aside className="space-y-8">
          <dl className="divide-y border-y">
            {facts.map(({ term, detail }) => (
              <div key={term} className="py-3">
                <dt className="text-sm text-muted-foreground">{term}</dt>
                <dd className="mt-0.5 font-medium">{detail}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h2 className="text-lg font-semibold">Often treats</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {doctor.conditions.map((condition) => (
                <li key={condition}>
                  <Link
                    href={doctorsHref({ q: condition })}
                    className="inline-block rounded-md border bg-card px-3 py-1.5 text-sm hover:bg-accent"
                  >
                    {condition}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
