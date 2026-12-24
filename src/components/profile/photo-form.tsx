"use client";

import { type ChangeEvent, useRef } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { FormMessage } from "@/components/auth/form-message";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { shrinkImage } from "@/lib/shrink-image";
import { useSubmit } from "@/lib/use-submit";
import type { User } from "@/lib/user";

const PHOTO_SIDE = 512;

export function PhotoForm({ name, avatarUrl }: { name: string; avatarUrl: string | null }) {
  const { submit, pending, message } = useSubmit();
  const { setUser } = useAuth();
  const input = useRef<HTMLInputElement>(null);

  async function send(change: () => Promise<{ message: string; data: { user: User } }>) {
    await submit(async () => {
      const result = await change();
      setUser(result.data.user);
      return result;
    });
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // so the same file can be chosen again after a problem
    if (!file) return;
    void send(async () =>
      api("/profile/photo", { method: "PUT", body: await shrinkImage(file, PHOTO_SIDE) }),
    );
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold">Photo</h2>
      <div className="mt-4 flex flex-wrap items-center gap-5">
        <Avatar name={name} src={avatarUrl} className="size-24 text-3xl" />
        <div className="flex flex-wrap gap-2">
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Profile photo"
            className="sr-only"
            tabIndex={-1}
            onChange={handleChange}
          />
          <Button variant="outline" disabled={pending} onClick={() => input.current?.click()}>
            {pending ? "One moment" : avatarUrl ? "Change photo" : "Add a photo"}
          </Button>
          {avatarUrl && (
            <Button
              variant="ghost"
              disabled={pending}
              onClick={() => void send(() => api("/profile/photo", { method: "DELETE" }))}
            >
              Remove photo
            </Button>
          )}
        </div>
      </div>
      <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
        Photos are kept on ImgBB, a public image service, so anyone with the link can open yours. Removing it here takes
        it off CareSync, but a copy can stay on ImgBB.
      </p>
      {message && (
        <div className="mt-4">
          <FormMessage>{message}</FormMessage>
        </div>
      )}
    </section>
  );
}
