"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Rating } from "@/components/doctors/rating";
import { Button } from "@/components/ui/button";
import type { FeaturedReview } from "@/lib/doctors";

/** A slider that also works by swiping, scrolling or using the keyboard. It never moves by itself. */
export function PatientFeedback({ reviews }: { reviews: FeaturedReview[] }) {
  const track = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const list = track.current;
    const card = list?.firstElementChild;
    if (!list || !card) return;
    const step = card.getBoundingClientRect().width + 16;
    const end = list.scrollWidth - list.clientWidth;
    const atEdge = direction === 1 ? list.scrollLeft >= end - 4 : list.scrollLeft <= 4;
    // Past the last review, start again from the other side.
    list.scrollTo({ left: atEdge ? (direction === 1 ? 0 : end) : list.scrollLeft + step * direction, behavior: "smooth" });
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl font-bold tracking-tight">What patients say</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" aria-label="Previous review" onClick={() => move(-1)}>
            <ArrowLeft aria-hidden="true" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next review" onClick={() => move(1)}>
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Patient reviews"
        className="relative mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]"
      >
        {reviews.map((review) => (
          <li
            key={review.id}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-lg border bg-card p-6 text-card-foreground sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
          >
            <Rating rating={review.rating} />
            <blockquote className="mt-3 text-lg leading-snug">{review.comment}</blockquote>
            <p className="mt-auto pt-5 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{review.patient}</span>, patient of{" "}
              <Link href={`/doctors/${review.doctor.slug}`} className="underline underline-offset-2 hover:text-foreground">
                {review.doctor.name}
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
