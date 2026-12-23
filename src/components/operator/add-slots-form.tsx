"use client";

import type { FormEvent } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/select-field";
import { api } from "@/lib/api";
import { useSubmit } from "@/lib/use-submit";
import { SlotFields } from "./slot-fields";

export function AddSlotsForm({ date, today, fee }: { date: string; today: string; fee: number }) {
  const { submit, pending, message, fields } = useSubmit();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    void submit(() => api("/slots", { method: "POST", body }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border bg-card p-5 text-card-foreground">
      <h2 className="text-xl font-semibold">Add slots</h2>
      {/* The key moves the date along when another day is chosen on the board. */}
      <SlotFields
        key={date}
        today={today}
        errors={fields}
        values={{ date, start: "17:00", end: "19:00", fee, mode: "in-person" }}
      />
      <SelectField
        label="Split into visits"
        name="visitMinutes"
        defaultValue="30"
        error={fields.visitMinutes}
        options={[
          ...[15, 20, 30, 45, 60].map((minutes) => ({ value: String(minutes), label: `${minutes} minutes each` })),
          { value: "", label: "One slot for the whole time" },
        ]}
      />
      {message && <FormMessage>{message}</FormMessage>}
      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? "Adding" : "Add slots"}
      </Button>
      <p className="text-sm text-muted-foreground">Times are Bangladesh time, from 9:00 am to 9:00 pm.</p>
    </form>
  );
}
