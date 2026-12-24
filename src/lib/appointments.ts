import type { VisitMode } from "./doctors";

export type AppointmentStatus = "pending" | "confirmed" | "in-progress" | "completed" | "cancelled";
export type Attendance = "arrived" | "missed";
export type PaymentStatus = "unpaid" | "paid" | "failed" | "cancelled" | "review" | "refunded";

export interface Medicine {
  name: string;
  dose: string;
  duration: string;
  instruction?: string;
}

export interface VisitRecord {
  diagnosis: string;
  medicines: Medicine[];
  advice?: string;
  notes?: string;
  issuedAt: string;
}

/** One booking in the patient's list. */
export interface AppointmentSummary {
  id: string;
  doctor: { name: string; slug: string };
  clinic: { name: string; address: string };
  date: string;
  start: string;
  end: string;
  ended: boolean;
  mode: VisitMode;
  fee: number;
  symptoms: string;
  status: AppointmentStatus;
  paymentStatus: "unpaid" | "paid";
  attendance: Attendance | null;
  cancelledBy: "patient" | "admin" | null;
  /** True while an unpaid booking still keeps its slot. */
  canPay: boolean;
  payUntil: string | null;
  hasRecord: boolean;
  reviewed: boolean;
}

/** One booking, with everything the patient who made it may see. */
export interface Appointment extends AppointmentSummary {
  doctor: { name: string; slug: string; qualifications: string; registrationNumber: string };
  patient: { name: string; phone: string };
  payment: {
    transactionId: string;
    status: PaymentStatus;
    amount: number;
    method: string | null;
    paidAt: string | null;
  } | null;
  record: VisitRecord | null;
  review: { rating: number; comment: string } | null;
}

export interface PaymentRow {
  transactionId: string;
  appointmentId: string;
  doctor: string;
  amount: number;
  status: PaymentStatus;
  method: string | null;
  date: string;
}

/** One visit in the doctor's queue. */
export interface QueueVisit {
  id: string;
  patient: { name: string; avatarUrl: string | null };
  date: string;
  start: string;
  end: string;
  mode: VisitMode;
  symptoms: string;
  status: AppointmentStatus;
  attendance: Attendance | null;
  hasRecord: boolean;
}

export interface QueueVisitDetail extends QueueVisit {
  phone: string;
  /** What the patient wrote about themselves, such as allergies. */
  about: string | null;
  record: VisitRecord | null;
  canCheckIn: boolean;
  canMarkMissed: boolean;
  history: { id: string; date: string; symptoms: string; record: VisitRecord | null }[];
}

/** Visits that are still ahead or happening now. Everything else is history. */
export function isUpcoming({ status, canPay, attendance, ended }: AppointmentSummary) {
  if (status === "pending") return canPay;
  if (status === "confirmed") return attendance === "arrived" || (attendance === null && !ended);
  return status === "in-progress";
}
