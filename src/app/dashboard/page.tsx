import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { dashboardPaths } from "@/lib/user";

/** Sends each person to the dashboard for their role. */
export default async function DashboardPage() {
  const user = await requireUser("/dashboard");
  redirect(dashboardPaths[user.role]);
}
