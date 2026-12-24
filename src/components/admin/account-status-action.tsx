import type { AccountStatus } from "@/lib/admin";
import type { UserRole } from "@/lib/user";
import { ConfirmAction } from "./confirm-action";

interface AccountStatusActionProps {
  id: string;
  name: string;
  role: UserRole;
  status: AccountStatus;
  className?: string;
}

/** Suspends an account or brings it back. */
export function AccountStatusAction({ id, name, role, status, className }: AccountStatusActionProps) {
  const isActive = status === "active";
  const effect =
    role === "operator" ? "They are logged out at once and patients no longer see them." : "They are logged out at once.";
  return (
    <ConfirmAction
      className={className}
      label={isActive ? "Suspend account" : "Reactivate account"}
      ariaLabel={`${isActive ? "Suspend" : "Reactivate"} ${name}`}
      title={isActive ? `Suspend ${name}?` : `Reactivate ${name}?`}
      description={
        isActive ? `${effect} Paid visits stay booked until you cancel them.` : "They can log in and use CareSync again."
      }
      confirm={isActive ? "Suspend" : "Reactivate"}
      harmless={!isActive}
      request={{
        path: `/admin/users/${id}/status`,
        method: "PATCH",
        body: { status: isActive ? "suspended" : "active" },
      }}
    />
  );
}
