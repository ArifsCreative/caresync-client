"use client";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { TicketDetail } from "@/lib/support";
import { useSubmit } from "@/lib/use-submit";

/** Closes a ticket or opens it again. Both can be undone, so it does not ask first. */
export function TicketStatusButton({ ticket }: { ticket: TicketDetail }) {
  const { submit, pending, message } = useSubmit();
  const action = ticket.status === "closed" ? "reopen" : "close";
  return (
    <>
      <Button
        variant="outline"
        disabled={pending}
        aria-label={`${action === "close" ? "Close" : "Reopen"} ${ticket.reference}`}
        onClick={() => void submit(() => api(`/admin/tickets/${ticket.id}`, { method: "PATCH", body: { action } }))}
      >
        {action === "close" ? "Close" : "Reopen"}
      </Button>
      {message && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {message}
        </p>
      )}
    </>
  );
}
