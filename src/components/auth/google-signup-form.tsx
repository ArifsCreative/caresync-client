"use client";

import { Button } from "@/components/ui/button";
import { FormMessage } from "./form-message";
import { RoleChoice } from "./role-choice";
import { useAuthForm } from "./use-auth-form";

export function GoogleSignupForm() {
  const { handleSubmit, pending, message, fields } = useAuthForm("/auth/google/complete", "/dashboard");

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-8 space-y-5">
      {message && <FormMessage>{message}</FormMessage>}
      <RoleChoice error={fields.role} />
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Creating your account…" : "Finish"}
      </Button>
    </form>
  );
}
