"use client";

import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api } from "@/lib/api";
import type { Department } from "@/lib/doctors";
import { useSubmit } from "@/lib/use-submit";

/** Adds a department, or edits the one it is given. */
export function DepartmentForm({ department }: { department?: Department }) {
  const { submit, pending, message, fields } = useSubmit();
  const [open, setOpen] = useState(false);
  const hasFieldError = Object.keys(fields).length > 0;
  // The API names the exact line, such as "conditions.2".
  const conditionError = Object.entries(fields).find(([name]) => name.startsWith("conditions"))?.[1];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { conditions, ...rest } = Object.fromEntries(new FormData(event.currentTarget));
    const body = {
      ...rest,
      conditions: String(conditions)
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };
    const saved = await submit(() =>
      department
        ? api(`/admin/departments/${department.slug}`, { method: "PUT", body })
        : api("/admin/departments", { method: "POST", body }),
    );
    if (saved) setOpen(false);
  }

  return (
    <>
      <Button
        variant={department ? "outline" : "default"}
        size={department ? "default" : "lg"}
        aria-label={department && `Edit ${department.name}`}
        onClick={() => setOpen(true)}
      >
        {department ? "Edit" : "Add department"}
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={department ? `Edit ${department.name}` : "Add a department"}
        description="Patients see this when they browse, and the AI assistant chooses from the same list."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field
            name="name"
            label="Name"
            defaultValue={department?.name}
            placeholder="Ophthalmology"
            required
            maxLength={60}
            error={fields.name}
          />
          <Field
            name="specialist"
            label="What its doctors are called"
            defaultValue={department?.specialist}
            placeholder="Ophthalmologist"
            required
            maxLength={60}
            error={fields.specialist}
          />
          <TextAreaField
            name="description"
            label="Description"
            defaultValue={department?.description}
            placeholder="Care for eyes and sight, from glasses to cataract surgery."
            required
            minLength={20}
            maxLength={300}
            rows={3}
            error={fields.description}
          />
          <TextAreaField
            name="conditions"
            label="Conditions"
            hint="One on each line, in everyday words."
            defaultValue={department?.conditions.join("\n")}
            placeholder={"Dry eyes\nCataract"}
            required
            rows={5}
            error={conditionError}
          />
          {message && !hasFieldError && <FormMessage>{message}</FormMessage>}
          <Button type="submit" size="lg" className="w-full" disabled={pending}>
            {pending ? "Saving" : "Save department"}
          </Button>
        </form>
      </Dialog>
    </>
  );
}
