"use client";

import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { SelectField } from "@/components/ui/select-field";
import { api } from "@/lib/api";
import { useSubmit } from "@/lib/use-submit";
import { roleLabels, type UserRole } from "@/lib/user";

const options = Object.entries(roleLabels).map(([value, label]) => ({ value, label }));

const effects: Record<UserRole, string> = {
  patient: "Can book visits. A doctor's profile leaves the site.",
  operator: "Can apply to be listed as a doctor.",
  admin: "Can see every booking and payment, and change other accounts. Give this only to people you trust.",
};

export function RoleAction({ id, name, role }: { id: string; name: string; role: UserRole }) {
  const { submit, pending, message } = useSubmit();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState(role);

  function handleOpen(next: boolean) {
    setChosen(role);
    setOpen(next);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = { role: chosen };
    if (await submit(() => api(`/admin/users/${id}/role`, { method: "PATCH", body }))) setOpen(false);
  }

  return (
    <>
      <Button variant="outline" aria-label={`Change the role of ${name}`} onClick={() => handleOpen(true)}>
        Change role
      </Button>
      <Dialog open={open} onOpenChange={handleOpen} title={`Change the role of ${name}`} description={effects[chosen]}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <SelectField
            label="Role"
            value={chosen}
            onChange={(event) => setChosen(event.target.value as UserRole)}
            options={options}
          />
          {message && <FormMessage>{message}</FormMessage>}
          <Button type="submit" size="lg" className="w-full" disabled={pending || chosen === role}>
            {pending ? "Saving" : "Save role"}
          </Button>
        </form>
      </Dialog>
    </>
  );
}
