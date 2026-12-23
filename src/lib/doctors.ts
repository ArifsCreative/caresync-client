import { notFound } from "next/navigation";
import { getApiOrigin } from "@/config/api-origin";

export type VisitMode = "in-person" | "online";

export interface Slot {
  id: string;
  /** HH:MM in Dhaka. */
  start: string;
  end: string;
  mode: VisitMode;
  fee: number;
  open: boolean;
}

export interface DoctorDay {
  /** YYYY-MM-DD in Dhaka. */
  date: string;
  slots: Slot[];
}

export interface DoctorCard {
  slug: string;
  name: string;
  avatarUrl: string | null;
  specialist: string;
  department: { slug: string; name: string };
  clinic: { slug: string; name: string };
  city: string;
  qualifications: string;
  experienceYears: number;
  modes: VisitMode[];
  fee: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  nextDay: DoctorDay | null;
}

export interface Review {
  id: string;
  patient: string;
  rating: number;
  comment: string;
  date: string;
}

export interface DoctorProfile extends DoctorCard {
  address: string;
  registrationNumber: string;
  languages: string[];
  bio: string;
  conditions: string[];
  week: DoctorDay[];
  reviews: Review[];
}

export interface Department {
  slug: string;
  name: string;
  specialist: string;
  description: string;
  conditions: string[];
  doctorCount: number;
}

export interface Clinic {
  slug: string;
  name: string;
  city: string;
  address: string;
  description: string;
  doctorCount: number;
}

export interface FeaturedReview extends Review {
  doctor: { name: string; slug: string };
}

export interface DoctorResults {
  doctors: DoctorCard[];
  total: number;
  page: number;
  pages: number;
}

/** For pages everyone can see: sends no cookie, and always asks for fresh slots. */
async function fetchPublic<T>(path: string): Promise<T> {
  const response = await fetch(`${getApiOrigin()}/api${path}`, { cache: "no-store" });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error(`The CareSync API answered ${response.status} for ${path}.`);
  return ((await response.json()) as { data: T }).data;
}

export const searchDoctors = (query: URLSearchParams) => fetchPublic<DoctorResults>(`/doctors?${query}`);

export const getDoctor = async (slug: string) =>
  (await fetchPublic<{ doctor: DoctorProfile }>(`/doctors/${encodeURIComponent(slug)}`)).doctor;

export const getDepartments = async () =>
  (await fetchPublic<{ departments: Department[] }>("/departments")).departments;

export const getClinics = async () => (await fetchPublic<{ clinics: Clinic[] }>("/clinics")).clinics;

export const getFeaturedReviews = async () =>
  (await fetchPublic<{ reviews: FeaturedReview[] }>("/reviews/featured")).reviews;

export function listCities(clinics: Clinic[]): string[] {
  return [...new Set(clinics.map(({ city }) => city))].sort();
}
