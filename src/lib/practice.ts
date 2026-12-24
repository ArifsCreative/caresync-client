import type { VisitMode } from "./doctors";
import type { UserRole } from "./user";

export type ApplicationStatus = "pending" | "approved" | "rejected" | "suspended";

/** A doctor's own profile, as only that doctor sees it. */
export interface Application {
  status: ApplicationStatus;
  verified: boolean;
  rejectionReason: string | null;
  submittedAt: string;
  slug: string;
  name: string;
  department: { slug: string; name: string };
  clinic: { slug: string; name: string };
  qualifications: string;
  registrationNumber: string;
  experienceYears: number;
  fee: number;
  bio: string;
  languages: string[];
  conditions: string[];
}

export interface OwnSlot {
  id: string;
  date: string;
  start: string;
  end: string;
  mode: VisitMode;
  fee: number;
  status: "open" | "held" | "booked";
  past: boolean;
}

export interface ApplicationRow {
  id: string;
  slug: string;
  name: string;
  email: string | null;
  department: string;
  clinic: string;
  city: string;
  registrationNumber: string;
  status: ApplicationStatus;
  verified: boolean;
  submittedAt: string;
}

export interface ApplicationDetail extends ApplicationRow {
  qualifications: string;
  experienceYears: number;
  fee: number;
  languages: string[];
  conditions: string[];
  bio: string;
  rejectionReason: string | null;
  hasLicence: boolean;
  account: { id: string; role: UserRole; status: "active" | "suspended" } | null;
}

export const languages = ["Bangla", "English", "Hindi", "Urdu", "Sylheti", "Chittagonian"];

export const statusLabels: Record<ApplicationStatus, string> = {
  pending: "Waiting",
  approved: "Approved",
  rejected: "Rejected",
  suspended: "Suspended",
};
