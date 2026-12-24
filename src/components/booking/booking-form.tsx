"use client";

import { Lock } from "lucide-react";
import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api, ApiError } from "@/lib/api";
import { startPayment } from "./start-payment";

export function BookingForm({ slotId, fee, phone }: { slotId: string; fee: string; phone: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError(null);
    try {
      const { data } = await api<{ id: string }>("/appointments", { method: "POST", body: { ...form, slotId } });
      await startPayment(data.id); // the button stays busy while the payment page opens
    } catch (problem) {
      setPending(false);
      if (!(problem instanceof ApiError)) throw problem;
      setError(problem);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <TextAreaField
        label="Your symptoms"
        name="symptoms"
        required
        minLength={10}
        maxLength={1000}
        error={error?.fields.symptoms}
        hint="Say what you feel, when it started and which medicines you take. Only this doctor reads it."
      />
      <Field
        label="Mobile number"
        name="phone"
        type="tel"
        autoComplete="tel"
        required
        maxLength={20}
        placeholder="01712345678"
        defaultValue={phone}
        error={error?.fields.phone}
        hint="The clinic calls this number if anything changes."
      />
      {error && <FormMessage>{error.message}</FormMessage>}
      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        <Lock aria-hidden="true" /> {pending ? "Opening the payment page" : `Continue to pay ${fee}`}
      </Button>
      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
        We hold the slot for 20 minutes while you pay on SSLCommerz. We send them your name, email and mobile number,
        but never your symptoms. CareSync does not see your card details.
      </p>
    </form>
  );
}
