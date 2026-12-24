import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  pages: number;
  hrefFor: (page: number) => string;
  label?: string;
}

export function Pagination({ page, pages, hrefFor, label = "Pages of doctors" }: PaginationProps) {
  if (pages <= 1) return null;
  const numbers = Array.from({ length: pages }, (_, index) => index + 1).filter(
    (number) => number === 1 || number === pages || Math.abs(number - page) <= 1,
  );

  return (
    <nav aria-label={label} className="mt-8 flex items-center justify-center gap-1">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} aria-label="Previous page" className={buttonVariants({ variant: "ghost", size: "icon" })}>
          <ChevronLeft aria-hidden="true" />
        </Link>
      )}
      {numbers.map((number, index) => (
        <span key={number} className="flex items-center gap-1">
          {index > 0 && number - (numbers[index - 1] ?? 0) > 1 && <span aria-hidden="true">…</span>}
          <Link
            href={hrefFor(number)}
            aria-label={`Page ${number}`}
            aria-current={number === page ? "page" : undefined}
            className={cn(buttonVariants({ variant: number === page ? "default" : "ghost", size: "icon" }), "tabular-nums")}
          >
            {number}
          </Link>
        </span>
      ))}
      {page < pages && (
        <Link href={hrefFor(page + 1)} aria-label="Next page" className={buttonVariants({ variant: "ghost", size: "icon" })}>
          <ChevronRight aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
