import { type ApplicationStatus, statusLabels } from "@/lib/practice";
import { cn } from "@/lib/utils";

const styles: Record<ApplicationStatus, string> = {
  pending: "border-foreground/40 bg-muted",
  approved: "border-primary/50 bg-accent text-accent-foreground",
  rejected: "border-destructive/60 bg-destructive/8",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={cn("inline-block rounded-sm border px-2 py-1 text-xs leading-none font-semibold", styles[status])}>
      {statusLabels[status]}
    </span>
  );
}
