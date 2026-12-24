"use client";

import { Star } from "lucide-react";
import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api } from "@/lib/api";
import { useSubmit } from "@/lib/use-submit";
import { cn } from "@/lib/utils";

export function ReviewForm({ appointmentId, doctor }: { appointmentId: string; doctor: string }) {
  const { submit, pending, message, fields } = useSubmit();
  const [rating, setRating] = useState(0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    void submit(() => api(`/appointments/${appointmentId}/review`, { method: "POST", body }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset>
        <legend className="text-sm font-semibold">How was your visit with {doctor}?</legend>
        <div className="mt-2 flex">
          {[1, 2, 3, 4, 5].map((value) => (
            <label
              key={value}
              className="cursor-pointer rounded-md p-1.5 has-focus-visible:outline-2 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name="rating"
                value={value}
                required
                checked={rating === value}
                onChange={() => setRating(value)}
                className="sr-only"
              />
              <span className="sr-only">{value === 1 ? "1 star" : `${value} stars`}</span>
              <Star
                aria-hidden="true"
                className={cn("size-7", value <= rating ? "fill-primary text-primary" : "text-input")}
              />
            </label>
          ))}
        </div>
        {fields.rating && <p className="mt-1.5 text-sm font-medium text-destructive">{fields.rating}</p>}
      </fieldset>
      <TextAreaField
        label="Your review"
        name="comment"
        required
        minLength={10}
        maxLength={600}
        rows={4}
        error={fields.comment}
        hint="Everyone can read this on the doctor's page with your first name. Leave out private health details."
      />
      {message && <FormMessage>{message}</FormMessage>}
      <Button type="submit" disabled={pending}>
        {pending ? "Sending" : "Publish review"}
      </Button>
    </form>
  );
}
