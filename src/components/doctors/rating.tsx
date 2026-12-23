import { Star } from "lucide-react";

export function Rating({ rating, reviewCount }: { rating: number; reviewCount?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star aria-hidden="true" className="size-4 fill-primary text-primary" />
      <span className="sr-only">Rated</span>
      <span className="font-semibold tabular-nums">{rating.toFixed(1)}</span>
      <span className="sr-only">out of 5</span>
      {reviewCount !== undefined && <span className="text-muted-foreground">({reviewCount})</span>}
    </span>
  );
}
