import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getApiOrigin } from "@/config/api-origin";
import { dashboardPaths, type User, type UserRole } from "./user";

const SESSION_COOKIE = "caresync_session";

/** For server components: asks the API who is logged in. Runs once per request. */
export const getSessionUser = cache(async (): Promise<User | null> => {
  const session = (await cookies()).get(SESSION_COOKIE);
  if (!session) return null;

  const response = await fetch(`${getApiOrigin()}/api/auth/session`, {
    headers: { cookie: `${SESSION_COOKIE}=${session.value}` },
    cache: "no-store",
  });
  // An outage must not look like a logout, so it goes to the error page instead.
  if (!response.ok) throw new Error("The CareSync API is not reachable.");
  const body = (await response.json()) as { data: { user: User | null } };
  return body.data.user;
});

/** Sends visitors to the login page and brings them back afterwards. */
export async function requireUser(returnTo: string): Promise<User> {
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  return user;
}

/** Sends people with another role to their own dashboard. The API still checks every request itself. */
export async function requireRole(role: UserRole): Promise<User> {
  const user = await requireUser(dashboardPaths[role]);
  if (user.role !== role) redirect(dashboardPaths[user.role]);
  return user;
}
