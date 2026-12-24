import type { PaymentStatus } from "@/lib/appointments";
import { Badge, type BadgeTone } from "./badge";

const badges: Record<PaymentStatus, [BadgeTone, string]> = {
  paid: ["good", "Paid"],
  unpaid: ["neutral", "Not paid"],
  failed: ["bad", "Failed"],
  cancelled: ["bad", "Cancelled"],
  review: ["neutral", "Being checked"],
  refunded: ["neutral", "Refunded"],
};

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  const [tone, label] = badges[status];
  return <Badge tone={tone}>{label}</Badge>;
}
