import { roleLabels, type UserRole } from "@/lib/user";

export function RoleBadge({ role }: { role: UserRole }) {
  return (
    <span className="inline-block rounded-sm border border-primary/50 bg-accent px-1.5 py-0.5 text-xs leading-none font-semibold text-accent-foreground">
      {roleLabels[role]}
    </span>
  );
}
