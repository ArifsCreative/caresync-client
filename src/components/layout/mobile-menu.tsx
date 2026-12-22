"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { MobileNavLinks } from "./nav-links";

export function MobileMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className={className}>
          <Menu />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-background px-5 pb-8"
        >
          <div className="flex h-16 shrink-0 items-center justify-between">
            <Dialog.Title className="font-display text-lg font-bold">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X />
              </Button>
            </Dialog.Close>
          </div>
          <nav aria-label="Main">
            <MobileNavLinks onNavigate={close} />
          </nav>
          {user === null && (
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Button asChild variant="outline" size="lg">
                <Link href="/login" onClick={close}>
                  Login
                </Link>
              </Button>
              <Button asChild size="lg">
                <Link href="/register" onClick={close}>
                  Register
                </Link>
              </Button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
