import type { ReactNode } from "react";

interface Figure {
  label: string;
  value: string;
  note?: ReactNode;
}

/** The headline numbers of a dashboard, in one row on wide screens. */
export function Figures({ items }: { items: Figure[] }) {
  return (
    <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, note }) => (
        <div key={label} className="flex flex-col bg-card p-5 text-card-foreground">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="mt-1 font-display text-3xl font-bold tabular-nums wrap-anywhere">{value}</dd>
          {note && <dd className="mt-1 text-sm text-muted-foreground">{note}</dd>}
        </div>
      ))}
    </dl>
  );
}
