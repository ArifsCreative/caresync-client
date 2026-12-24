import type { AppointmentStatus, Attendance, PaymentStatus } from "./appointments";
import type { VisitMode } from "./doctors";
import type { ApplicationStatus } from "./practice";
import type { UserRole } from "./user";

export interface Overview {
  users: Record<UserRole, number>;
  doctors: Record<ApplicationStatus, number>;
  revenue: number;
  toReview: { count: number; amount: number };
  months: { month: string; payments: number; revenue: number }[];
  activeAppointments: number;
  openTickets: number;
  topSpecialties: { name: string; appointments: number; revenue: number }[];
}

export type AccountStatus = "active" | "suspended";

export interface Account {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  avatarUrl: string | null;
  /** The main admin, whose account no other admin can change. */
  owner: boolean;
  joinedAt: string;
}

export interface Booking {
  id: string;
  patient: { name: string; email: string | null };
  doctor: string;
  clinic: string;
  date: string;
  start: string;
  mode: VisitMode;
  fee: number;
  status: AppointmentStatus;
  attendance: Attendance | null;
  paymentStatus: "unpaid" | "paid";
  canPay: boolean;
}

export type ReviewReason = "risky" | "slot-taken" | "cancelled" | "paid-twice" | "visit-cancelled";

export interface Transaction {
  id: string;
  transactionId: string;
  bankTransactionId: string | null;
  patient: { name: string; email: string | null };
  doctor: string;
  amount: number;
  method: string | null;
  status: PaymentStatus;
  reviewReason: ReviewReason | null;
  refundReference: string | null;
  date: string;
  refundedAt: string | null;
}

export interface AdminPage {
  total: number;
  page: number;
  pages: number;
}

export interface OperatorAnalytics {
  totals: {
    appointments: number;
    revenue: number;
    completed: number;
    upcoming: number;
    missed: number;
    online: number;
  };
  months: { month: string; appointments: number; revenue: number }[];
  /** "stars" counts the reviews with one star first and five stars last. */
  feedback: { average: number; count: number; stars: number[] };
  reviews: { id: string; patient: string; rating: number; comment: string; date: string }[];
}
