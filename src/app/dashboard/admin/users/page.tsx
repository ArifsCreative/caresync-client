import type { Metadata } from "next";
import { AccountStatusAction } from "@/components/admin/account-status-action";
import { ListFilters } from "@/components/admin/list-filters";
import { RoleAction } from "@/components/admin/role-action";
import { Pagination } from "@/components/doctors/pagination";
import { PageIntro } from "@/components/layout/page-intro";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { RoleBadge } from "@/components/ui/role-badge";
import type { Account, AdminPage } from "@/lib/admin";
import { formatMoment, plural } from "@/lib/format";
import { readListParams } from "@/lib/list-params";
import { fetchFromApi, requireRole } from "@/lib/session";
import { roleLabels } from "@/lib/user";

export const metadata: Metadata = { title: "Users" };

export default async function UsersPage({ searchParams }: PageProps<"/dashboard/admin/users">) {
  const admin = await requireRole("admin");
  const filters = { role: ["patient", "operator", "admin"], status: ["active", "suspended"] };
  const { values, page, queryFor } = readListParams(await searchParams, filters);
  const { users, total, pages } = await fetchFromApi<AdminPage & { users: Account[] }>(
    `/admin/users?${queryFor(page)}`,
  );

  return (
    <PageIntro title="Users" description="Change what people can do here, or stop an account that breaks the rules.">
      <ListFilters
        action="/dashboard/admin/users"
        q={values.q}
        placeholder="Name or email"
        selects={[
          {
            name: "role",
            label: "Role",
            value: values.role,
            options: Object.entries(roleLabels).map(([value, label]) => ({ value, label })),
          },
          {
            name: "status",
            label: "Status",
            value: values.status,
            options: [
              { value: "active", label: "Active" },
              { value: "suspended", label: "Suspended" },
            ],
          },
        ]}
      />
      <p className="mt-6 text-sm text-muted-foreground">{plural(total, "account")}</p>
      <ul className="mt-3 divide-y rounded-lg border bg-card text-card-foreground">
        {users.map((user) => {
          const isSelf = user.id === admin.id;
          return (
            <li
              key={user.id}
              className="grid gap-x-6 gap-y-3 p-4 md:min-h-20 md:grid-cols-[minmax(0,1fr)_11rem_auto] md:items-center"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Avatar name={user.name.replace(/^Dr\.\s*/, "")} src={user.avatarUrl} />
                <div className="min-w-0">
                  <p className="font-semibold wrap-anywhere">{user.name}</p>
                  <p className="text-sm text-muted-foreground wrap-anywhere">{user.email}</p>
                </div>
              </div>
              <div className="text-sm">
                <p className="flex flex-wrap items-center gap-2">
                  <RoleBadge role={user.role} />
                  {user.status === "suspended" && <Badge tone="bad">Suspended</Badge>}
                </p>
                <p className="mt-1 text-muted-foreground">Joined {formatMoment(user.joinedAt).split(",")[0]}</p>
              </div>
              {isSelf || user.owner ? (
                <p className="text-sm text-muted-foreground">{isSelf ? "This is you" : "Owner, cannot be changed"}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <RoleAction id={user.id} name={user.name} role={user.role} />
                  <AccountStatusAction {...user} />
                </div>
              )}
            </li>
          );
        })}
        {users.length === 0 && <li className="p-5 text-muted-foreground">No account matches this search.</li>}
      </ul>
      <Pagination
        page={page}
        pages={pages}
        label="Pages of users"
        hrefFor={(number) => `/dashboard/admin/users?${queryFor(number)}`}
      />
    </PageIntro>
  );
}
