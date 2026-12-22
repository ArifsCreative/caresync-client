"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormMessage } from "./form-message";
import { GoogleButton } from "./google-button";
import { PasswordField } from "./password-field";
import { RoleChoice } from "./role-choice";
import { useAuthForm } from "./use-auth-form";

export function RegisterForm() {
  const { handleSubmit, pending, message, fields } = useAuthForm("/auth/register", "/dashboard");

  return (
    <div className="mt-8 space-y-5">
      <form method="post" onSubmit={handleSubmit} className="space-y-5">
        {message && <FormMessage>{message}</FormMessage>}
        <RoleChoice error={fields.role} />
        <Field label="Full name" name="name" autoComplete="name" required maxLength={80} error={fields.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" required error={fields.email} />
        <PasswordField autoComplete="new-password" showRules error={fields.password} />
        <Field
          label="Profile image link (optional)"
          name="avatarUrl"
          type="url"
          inputMode="url"
          placeholder="https://"
          maxLength={500}
          error={fields.avatarUrl}
        />
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? "Creating your account…" : "Create account"}
        </Button>
      </form>
      <GoogleButton nextPath="/dashboard" />
      <p className="text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-foreground underline underline-offset-4">
          Log in
        </Link>
      </p>
    </div>
  );
}
