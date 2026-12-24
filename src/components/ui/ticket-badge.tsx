import type { TicketStatus } from "@/lib/support";
import { Badge, type BadgeTone } from "./badge";

const badges: Record<TicketStatus, [BadgeTone, string]> = {
  open: ["neutral", "Waiting for a reply"],
  answered: ["good", "Answered"],
  closed: ["neutral", "Closed"],
};

export function TicketBadge({ status }: { status: TicketStatus }) {
  const [tone, label] = badges[status];
  return <Badge tone={tone}>{label}</Badge>;
}
