import { type ApplicationStatus, statusLabels } from "@/lib/practice";
import { Badge, type BadgeTone } from "./badge";

const tones: Record<ApplicationStatus, BadgeTone> = {
  pending: "neutral",
  approved: "good",
  rejected: "bad",
  suspended: "bad",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return <Badge tone={tones[status]}>{statusLabels[status]}</Badge>;
}
