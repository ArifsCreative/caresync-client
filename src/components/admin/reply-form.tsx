"use client";

import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api } from "@/lib/api";
import type { TicketDetail } from "@/lib/support";
import { useSubmit } from "@/lib/use-submit";

export function ReplyForm({ ticket }: { ticket: TicketDetail }) {
  const { submit, pending, message, fields } = useSubmit();
  const [open, setOpen] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = { action: "reply", ...Object.fromEntries(new FormData(event.currentTarget)) };
    if (await submit(() => api(`/admin/tickets/${ticket.id}`, { method: "PATCH", body }))) setOpen(false);
  }

  return (
    <>
      <Button aria-label={`Reply to ${ticket.reference}`} onClick={() => setOpen(true)}>
        {ticket.reply ? "Edit reply" : "Reply"}
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={`Reply to ${ticket.name}`}
        description={
          ticket.hasAccount
            ? "They read it on the Contact page when they are logged in."
            : `This person has no account, so also send your reply to ${ticket.email} yourself.`
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextAreaField
            label="Reply"
            name="reply"
            required
            minLength={10}
            maxLength={2000}
            rows={6}
            defaultValue={ticket.reply ?? ""}
            error={fields.reply}
          />
          {message && !fields.reply && <FormMessage>{message}</FormMessage>}
          <Button type="submit" size="lg" className="w-full" disabled={pending}>
            {pending ? "Saving" : "Save reply"}
          </Button>
        </form>
      </Dialog>
    </>
  );
}
