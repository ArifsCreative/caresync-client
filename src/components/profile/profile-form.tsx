"use client";

import type { FormEvent } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api } from "@/lib/api";
import type { Profile } from "@/lib/support";
import { useSubmit } from "@/lib/use-submit";
import type { User, UserRole } from "@/lib/user";

const bioHints: Record<UserRole, string> = {
  patient: "Doctors you book can read this. Allergies, long-term illnesses and regular medicines help them most.",
  operator: "Only CareSync can read this for now. Patients read the text in your application.",
  admin: "Only you can read this.",
};

export function ProfileForm({ profile, role }: { profile: Profile; role: UserRole }) {
  const { submit, pending, message, fields } = useSubmit();
  const { setUser } = useAuth();
  const { nameLocked } = profile;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    await submit(async () => {
      const result = await api<{ user: User }>("/profile", { method: "PUT", body });
      setUser(result.data.user);
      return result;
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Field
        label="Name"
        name="name"
        autoComplete="name"
        required
        maxLength={80}
        defaultValue={profile.name}
        readOnly={nameLocked}
        error={fields.name}
        hint={nameLocked ? "Checked with your licence. Contact support to change it." : undefined}
      />
      <Field label="Email" type="email" value={profile.email} readOnly hint="You log in with this, so it cannot change." />
      <Field
        label="Mobile number (optional)"
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={20}
        placeholder="01712345678"
        defaultValue={profile.phone}
        error={fields.phone}
        hint={role === "patient" ? "Filled in for you when you book." : "Only you can see it."}
      />
      <TextAreaField
        label={nameLocked ? "About your work" : "About you (optional)"}
        name="bio"
        rows={6}
        required={nameLocked}
        minLength={nameLocked ? 60 : undefined}
        maxLength={nameLocked ? 1200 : 600}
        defaultValue={profile.bio}
        error={fields.bio}
        hint={nameLocked ? "Patients read this on your page." : bioHints[role]}
      />
      {message && <FormMessage>{message}</FormMessage>}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving" : "Save profile"}
      </Button>
    </form>
  );
}
