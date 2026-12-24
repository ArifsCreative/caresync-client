import { notFound } from "next/navigation";
import type { Appointment } from "./appointments";
import { fetchFromApi, requireUser } from "./session";

/** Loads one visit of the patient who is logged in. Anything else is "not found". */
export async function getOwnVisit(id: string, page = ""): Promise<Appointment> {
  if (!/^[a-f\d]{24}$/.test(id)) notFound();
  const user = await requireUser(`/dashboard/patient/appointments/${id}${page}`);
  if (user.role !== "patient") notFound();
  return (await fetchFromApi<{ appointment: Appointment }>(`/appointments/${id}`)).appointment;
}
