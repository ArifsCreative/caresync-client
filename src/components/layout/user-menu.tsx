"use client";

import { ChevronDown, LogOut } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { useLogout } from "@/components/auth/use-logout";
import { Avatar } from "@/components/ui/avatar";
import { RoleBadge } from "@/components/ui/role-badge";
import { getAccountLinks } from "@/config/account-links";
import type { User } from "@/lib/user";

const itemStyle =
  "flex h-10 cursor-pointer items-center gap-2 rounded-sm px-3 text-sm font-medium outline-none data-highlighted:bg-accent";

export function UserMenu({ user }: { user: User }) {
  const logout = useLogout();

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="group flex h-12 items-center gap-2.5 rounded-md px-1.5 text-left hover:bg-accent">
        <Avatar name={user.name} src={user.avatarUrl} />
        <span className="hidden sm:block">
          <span className="block max-w-32 truncate text-sm leading-tight font-semibold">{user.name}</span>
          <RoleBadge role={user.role} />
        </span>
        <span className="sr-only">Open account menu</span>
        <ChevronDown className="hidden size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180 sm:block" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 w-60 rounded-md border bg-popover p-1.5 text-popover-foreground shadow-lg"
        >
          <div className="px-3 pt-1.5 pb-2.5">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          </div>
          <DropdownMenu.Separator className="mb-1.5 h-px bg-border" />
          {getAccountLinks(user.role).map(({ href, label }) => (
            <DropdownMenu.Item key={href} asChild className={itemStyle}>
              <Link href={href}>{label}</Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1.5 h-px bg-border" />
          <DropdownMenu.Item className={itemStyle} onSelect={() => void logout()}>
            <LogOut className="size-4" /> Log out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
