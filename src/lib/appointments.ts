import type { VisitMode } from "./doctors";

export type AppointmentStatus = "pending" | "confirmed" | "in-progress" | "completed" | "cancelled";

/** One booking, as the patient who made it sees it. */
export interface Appointment {
  id: string;
  doctor: { name: string; slug: string };
  clinic: { name: string; address: string };
  date: string;
  start: string;
  end: string;
  mode: VisitMode;
  fee: number;
  symptoms: string;
  status: AppointmentStatus;
  paymentStatus: "unpaid" | "paid";
  payment: {
    transactionId: string;
    status: "unpaid" | "paid" | "failed" | "cancelled" | "review";
    amount: number;
    method: string | null;
    paidAt: string | null;
  } | null;
}
