import { dashboardPaths, type UserRole } from "@/lib/user";
import type { NavLink } from "./navigation";

const roleLinks: Record<UserRole, NavLink[]> = {
  patient: [
    { href: "/dashboard/patient/appointments", label: "My Appointments" },
    { href: "/dashboard/patient/payments", label: "Payment History" },
  ],
  operator: [
    { href: "/dashboard/operator/schedule", label: "My Slots" },
    { href: "/dashboard/operator/queue", label: "Schedule Queue" },
  ],
  admin: [{ href: "/dashboard/admin/doctors", label: "Doctor Applications" }],
};

/** The links in the menu under the person's name. */
export function getAccountLinks(role: UserRole): NavLink[] {
  return [
    { href: dashboardPaths[role], label: "Dashboard" },
    ...roleLinks[role],
    { href: "/profile", label: "Profile Settings" },
  ];
}
