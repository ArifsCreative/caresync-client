import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { DoctorCard } from "@/lib/doctors";
import { formatDay, formatFee, formatTime, modeLabels, plural } from "@/lib/format";
import { AvailabilityStrip } from "./availability-strip";
import { Rating } from "./rating";
import { SaveButton } from "./save-button";
import { VerifiedBadge } from "./verified-badge";

/** One line of the All Doctors board. Every strip shares the same hours, so days can be compared at a glance. */
export function DoctorRow({ doctor, today }: { doctor: DoctorCard; today: string }) {
  const next = doctor.nextDay?.slots.find(({ open }) => open);

  return (
    <li className="grid gap-x-6 gap-y-4 rounded-lg border bg-card p-4 text-card-foreground sm:p-5 lg:min-h-40 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_9.5rem] lg:items-center">
      <div className="flex gap-4">
        <Avatar name={doctor.name.replace(/^Dr\.\s*/, "")} src={doctor.avatarUrl} className="size-14 text-lg" />
        <div className="min-w-0">
          <h2 className="text-lg leading-snug font-semibold">
            <Link href={`/doctors/${doctor.slug}`} className="hover:underline">
              {doctor.name}
            </Link>
          </h2>
          <p className="text-sm text-muted-foreground">
            {doctor.specialist}, {plural(doctor.experienceYears, "year")}
          </p>
          <p className="text-sm text-muted-foreground">
            {doctor.clinic.name}, {doctor.city}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
            <Rating rating={doctor.rating} reviewCount={doctor.reviewCount} />
            {doctor.verified && <VerifiedBadge />}
          </div>
        </div>
        <SaveButton slug={doctor.slug} name={doctor.name} className="-mt-2 -mr-2 ml-auto lg:mr-0" />
      </div>

      <div>
        <p className="mb-2 text-sm">
          {doctor.nextDay && next ? (
            <>
              <strong>{formatDay(doctor.nextDay.date, today)}</strong>, from {formatTime(next.start)}
            </>
          ) : (
            "No open slots this week"
          )}
        </p>
        <AvailabilityStrip day={doctor.nextDay ?? undefined} />
      </div>

      <div className="flex items-center justify-between gap-3 border-t pt-4 lg:flex-col lg:items-stretch lg:border-0 lg:pt-0 lg:text-right">
        <div>
          <p className="text-xl font-semibold tabular-nums">{formatFee(doctor.fee)}</p>
          <p className="text-sm text-muted-foreground">
            {doctor.modes.length === 2 ? "Online or in person" : doctor.modes.map((mode) => modeLabels[mode]).join("")}
          </p>
        </div>
        <Button asChild>
          <Link href={`/doctors/${doctor.slug}#slots`} aria-label={`See slots for ${doctor.name}`}>
            See slots
          </Link>
        </Button>
      </div>
    </li>
  );
}
