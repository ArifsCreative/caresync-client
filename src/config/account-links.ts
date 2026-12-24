import { dashboardPaths, type UserRole } from "@/lib/user";
import type { NavLink } from "./navigation";

export const adminLinks: NavLink[] = [
  { href: "/dashboard/admin", label: "Overview" },
  { href: "/dashboard/admin/doctors", label: "Doctors" },
  { href: "/dashboard/admin/users", label: "Users" },
  { href: "/dashboard/admin/bookings", label: "Bookings" },
  { href: "/dashboard/admin/payments", label: "Payments" },
  { href: "/dashboard/admin/departments", label: "Departments" },
  { href: "/dashboard/admin/tickets", label: "Support" },
];

const roleLinks: Record<UserRole, NavLink[]> = {
  patient: [
    { href: "/dashboard/patient/appointments", label: "My Appointments" },
    { href: "/dashboard/patient/payments", label: "Payment History" },
    { href: "/dashboard/patient/saved", label: "Saved Specialists" },
  ],
  operator: [
    { href: "/dashboard/operator/schedule", label: "My Slots" },
    { href: "/dashboard/operator/queue", label: "Schedule Queue" },
    { href: "/dashboard/operator/analytics", label: "Analytics & Earnings" },
  ],
  // The overview is the dashboard itself.
  admin: adminLinks.slice(1),
};

/** The links in the menu under the person's name. */
export function getAccountLinks(role: UserRole): NavLink[] {
  return [
    { href: dashboardPaths[role], label: "Dashboard" },
    ...roleLinks[role],
    { href: "/profile", label: "Profile Settings" },
  ];
}
