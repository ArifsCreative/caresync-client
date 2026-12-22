import { dashboardPaths, type UserRole } from "@/lib/user";
import type { NavLink } from "./navigation";

const scheduleLinks: Partial<Record<UserRole, NavLink>> = {
  patient: { href: "/dashboard/patient/appointments", label: "My Appointments" },
  operator: { href: "/dashboard/operator/queue", label: "Schedule Queue" },
};

/** The links in the menu under the person's name. */
export function getAccountLinks(role: UserRole): NavLink[] {
  const schedule = scheduleLinks[role];
  return [
    { href: dashboardPaths[role], label: "Dashboard" },
    ...(schedule ? [schedule] : []),
    { href: "/profile", label: "Profile Settings" },
  ];
}
