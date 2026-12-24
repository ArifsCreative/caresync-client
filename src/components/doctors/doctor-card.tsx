import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { DoctorCard as Doctor } from "@/lib/doctors";
import { formatDay, formatFee, formatTime } from "@/lib/format";
import { AvailabilityStrip } from "./availability-strip";
import { Rating } from "./rating";
import { SaveButton } from "./save-button";
import { VerifiedBadge } from "./verified-badge";

export function DoctorCard({ doctor, today }: { doctor: Doctor; today: string }) {
  const next = doctor.nextDay?.slots.find(({ open }) => open);

  return (
    <article className="flex h-full flex-col rounded-lg border bg-card p-5 text-card-foreground">
      <div className="flex gap-4">
        <Avatar name={doctor.name.replace(/^Dr\.\s*/, "")} src={doctor.avatarUrl} className="size-14 text-lg" />
        <div className="min-w-0">
          <h3 className="text-lg leading-snug font-semibold">
            <Link href={`/doctors/${doctor.slug}`} className="hover:underline">
              {doctor.name}
            </Link>
          </h3>
          <p className="text-sm text-muted-foreground">
            {doctor.specialist}, {doctor.city}
          </p>
        </div>
        <SaveButton slug={doctor.slug} name={doctor.name} className="-mt-2 -mr-2 ml-auto" />
      </div>
      <div className="mt-3 flex items-center gap-4">
        <Rating rating={doctor.rating} reviewCount={doctor.reviewCount} />
        {doctor.verified && <VerifiedBadge />}
      </div>

      <div className="mt-auto pt-5">
        <p className="mb-2 text-sm">
          {doctor.nextDay && next ? (
            <>
              Next open: <strong>{formatDay(doctor.nextDay.date, today)}</strong>, {formatTime(next.start)}
            </>
          ) : (
            "No open slots this week"
          )}
        </p>
        <AvailabilityStrip day={doctor.nextDay ?? undefined} />
        <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4">
          <p className="text-lg font-semibold tabular-nums">{formatFee(doctor.fee)}</p>
          <Button asChild>
            <Link href={`/doctors/${doctor.slug}#slots`} aria-label={`See slots for ${doctor.name}`}>
              See slots
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
