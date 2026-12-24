"use client";

import { Plus, Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api } from "@/lib/api";
import type { Medicine, VisitRecord } from "@/lib/appointments";
import { useSubmit } from "@/lib/use-submit";

const MAX_MEDICINES = 15;
const parts = [
  { name: "name", label: "Medicine", placeholder: "Paracetamol 500 mg", maxLength: 80, required: true },
  { name: "dose", label: "Dose", placeholder: "1+0+1", maxLength: 60, required: true },
  { name: "duration", label: "For how long", placeholder: "5 days", maxLength: 40, required: true },
  { name: "instruction", label: "How to take it", placeholder: "After food", maxLength: 120, required: false },
] as const;

/** The digital prescription and the notes of one visit. */
export function RecordForm({ visitId, record }: { visitId: string; record: VisitRecord | null }) {
  const { submit, pending, message, fields } = useSubmit();
  // Each row keeps its own number, so removing one does not mix up what is typed in the others.
  const [rows, setRows] = useState<{ key: number; medicine?: Medicine }[]>(() =>
    record ? record.medicines.map((medicine, key) => ({ key, medicine })) : [{ key: 0 }],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      diagnosis: form.get("diagnosis"),
      medicines: rows.map(({ key }) =>
        Object.fromEntries(parts.map(({ name }) => [name, form.get(`${name}-${key}`)])),
      ),
      advice: form.get("advice"),
      notes: form.get("notes"),
    };
    void submit(() => api(`/operator/queue/${visitId}/record`, { method: "PUT", body }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Field
        label="Diagnosis"
        name="diagnosis"
        required
        maxLength={300}
        defaultValue={record?.diagnosis}
        error={fields.diagnosis}
      />
      <fieldset className="space-y-4">
        <legend className="font-semibold">Medicines</legend>
        {rows.map(({ key, medicine }, index) => (
          <div key={key} className="rounded-md border p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {parts.map(({ name, ...props }) => (
                <Field
                  key={name}
                  {...props}
                  name={`${name}-${key}`}
                  defaultValue={medicine?.[name]}
                  error={fields[`medicines.${index}.${name}`]}
                />
              ))}
            </div>
            <Button
              type="button"
              variant="ghost"
              className="mt-3"
              aria-label={`Remove medicine ${index + 1}`}
              onClick={() => setRows(rows.filter((row) => row.key !== key))}
            >
              <Trash2 aria-hidden="true" /> Remove
            </Button>
          </div>
        ))}
        {rows.length < MAX_MEDICINES && (
          <Button
            type="button"
            variant="outline"
            onClick={() => setRows([...rows, { key: Math.max(-1, ...rows.map((row) => row.key)) + 1 }])}
          >
            <Plus aria-hidden="true" /> Add a medicine
          </Button>
        )}
      </fieldset>
      <TextAreaField
        label="Advice (optional)"
        name="advice"
        rows={3}
        maxLength={1000}
        defaultValue={record?.advice}
        error={fields.advice}
        placeholder="Drink plenty of water. Come back if the fever lasts more than three days."
      />
      <TextAreaField
        label="Consultation notes (optional)"
        name="notes"
        rows={5}
        maxLength={3000}
        defaultValue={record?.notes}
        error={fields.notes}
        hint="The patient can read and download everything on this form."
      />
      {message && <FormMessage>{message}</FormMessage>}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving" : record ? "Save changes" : "Issue prescription"}
      </Button>
    </form>
  );
}
