"use client";

import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api } from "@/lib/api";
import { useSubmit } from "@/lib/use-submit";

/** Sends a support ticket. Someone who is logged in writes under the name and email of their account. */
export function ContactForm({ account }: { account: { name: string; email: string } | null }) {
  const { submit, pending, message, fields } = useSubmit();
  const [reference, setReference] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    await submit(async () => {
      const result = await api<{ reference: string }>("/support/tickets", { method: "POST", body });
      setReference(result.data.reference);
      return result;
    });
  }

  if (reference) {
    return (
      <div role="status" className="rounded-lg border border-primary bg-accent p-5 text-accent-foreground">
        <h3 className="text-lg font-semibold">Your ticket is {reference}</h3>
        <p className="mt-1.5 leading-relaxed">
          {account
            ? "Our reply appears on this page, under Your tickets."
            : "Keep this number. We reply to the email address you gave."}
        </p>
        <Button variant="outline" className="mt-4" onClick={() => setReference(null)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          defaultValue={account?.name}
          readOnly={account !== null}
          error={fields.name}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          defaultValue={account?.email}
          readOnly={account !== null}
          error={fields.email}
        />
      </div>
      <Field
        label="Subject"
        name="subject"
        required
        minLength={3}
        maxLength={120}
        placeholder="A payment I do not recognise"
        error={fields.subject}
      />
      <TextAreaField
        label="Message"
        name="message"
        required
        minLength={20}
        maxLength={2000}
        rows={6}
        error={fields.message}
        hint="Do not write passwords, card numbers or medical details here."
      />
      {/* People never see this box. Spam programs fill it in, and the server then drops the message. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {message && <FormMessage>{message}</FormMessage>}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending" : "Send message"}
      </Button>
    </form>
  );
}
