import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { getApiOrigin } from "@/config/api-origin";
import { dashboardPaths, type User, type UserRole } from "./user";

const SESSION_COOKIE = "caresync_session";

/** For server components: calls the API as the person who is logged in. */
export async function fetchFromApi<T>(path: string): Promise<T> {
  const session = (await cookies()).get(SESSION_COOKIE);
  const response = await fetch(`${getApiOrigin()}/api${path}`, {
    headers: session ? { cookie: `${SESSION_COOKIE}=${session.value}` } : undefined,
    cache: "no-store",
  });
  if (response.status === 404) notFound();
  // An outage must not look like a logout, so it goes to the error page instead.
  if (!response.ok) throw new Error(`The CareSync API answered ${response.status} for ${path}.`);
  return ((await response.json()) as { data: T }).data;
}

/** Who is logged in, or null. Runs once per request. */
export const getSessionUser = cache(async (): Promise<User | null> => {
  if (!(await cookies()).has(SESSION_COOKIE)) return null;
  return (await fetchFromApi<{ user: User | null }>("/auth/session")).user;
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
