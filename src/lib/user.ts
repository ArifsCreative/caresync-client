export type UserRole = "patient" | "operator" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string | null;
}

export const roleLabels: Record<UserRole, string> = {
  patient: "Patient",
  operator: "Doctor",
  admin: "Admin",
};

export const dashboardPaths: Record<UserRole, string> = {
  patient: "/dashboard/patient",
  operator: "/dashboard/operator",
  admin: "/dashboard/admin",
};

/** Accepts only a path on this site, so a login link cannot send people elsewhere. */
export function safePath(value: unknown): string {
  return typeof value === "string" && /^\/(?![/\\])[\w\-./?=&%]*$/.test(value) && !value.includes("//")
    ? value
    : "/dashboard";
}
