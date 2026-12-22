"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormMessage } from "./form-message";
import { GoogleButton } from "./google-button";
import { PasswordField } from "./password-field";
import { useAuthForm } from "./use-auth-form";

export function LoginForm({ nextPath, problem }: { nextPath: string; problem?: string }) {
  const { handleSubmit, pending, message, fields } = useAuthForm("/auth/login", nextPath);
  const alert = message ?? (pending ? null : problem);

  return (
    <div className="mt-8 space-y-5">
      <form method="post" onSubmit={handleSubmit} className="space-y-5">
        {alert && <FormMessage>{alert}</FormMessage>}
        <Field label="Email" name="email" type="email" autoComplete="email" required error={fields.email} />
        <PasswordField autoComplete="current-password" error={fields.password} />
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? "Logging in…" : "Log in"}
        </Button>
      </form>
      <GoogleButton nextPath={nextPath} />
      <p className="text-sm text-muted-foreground">
        New to CareSync?{" "}
        <Link href="/register" className="font-semibold text-foreground underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </div>
  );
}
