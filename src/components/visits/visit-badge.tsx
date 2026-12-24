import { Badge, type BadgeTone } from "@/components/ui/badge";
import type { AppointmentStatus, Attendance } from "@/lib/appointments";

const badges: Record<AppointmentStatus, [BadgeTone, string]> = {
  pending: ["neutral", "Pending"],
  confirmed: ["good", "Confirmed"],
  "in-progress": ["strong", "In progress"],
  completed: ["good", "Completed"],
  cancelled: ["bad", "Cancelled"],
};

interface VisitBadgeProps {
  status: AppointmentStatus;
  attendance: Attendance | null;
  /** An unpaid booking that lost its slot counts as cancelled. */
  canPay?: boolean;
}

export function VisitBadge({ status, attendance, canPay = true }: VisitBadgeProps) {
  let [tone, label] = badges[status === "pending" && !canPay ? "cancelled" : status];
  if (status === "confirmed" && attendance === "arrived") label = "Checked in";
  if (status === "confirmed" && attendance === "missed") [tone, label] = ["bad", "Missed"];
  return <Badge tone={tone}>{label}</Badge>;
}
