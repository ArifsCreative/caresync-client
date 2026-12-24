"use client";

import { type FormEvent, useState } from "react";
import { AccountStatusAction } from "@/components/admin/account-status-action";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api } from "@/lib/api";
import type { ApplicationDetail } from "@/lib/practice";
import { useSubmit } from "@/lib/use-submit";

export function DecisionPanel({ doctor }: { doctor: ApplicationDetail }) {
  const { submit, pending, message, fields } = useSubmit();
  const [rejecting, setRejecting] = useState(false);
  const { id, name, status, submittedAt, verified, account } = doctor;

  const decide = (body: object) =>
    submit(() => api(`/admin/doctors/${id}/decision`, { method: "PATCH", body: { submittedAt, ...body } }));

  async function handleReject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const reason = new FormData(event.currentTarget).get("reason");
    if (await decide({ decision: "reject", reason })) setRejecting(false);
  }

  return (
    <div className="space-y-3">
      {(status === "pending" || status === "rejected") && (
        <Button size="lg" className="w-full" disabled={pending} onClick={() => void decide({ decision: "approve" })}>
          Approve and list
        </Button>
      )}
      {status === "approved" && (
        <Button
          size="lg"
          variant="outline"
          className="w-full"
          disabled={pending}
          onClick={() =>
            void submit(() => api(`/admin/doctors/${id}/verified`, { method: "PATCH", body: { verified: !verified } }))
          }
        >
          {verified ? "Remove verified badge" : "Give verified badge"}
        </Button>
      )}
      {(status === "pending" || status === "approved") && (
        <Button size="lg" variant="outline" className="w-full" disabled={pending} onClick={() => setRejecting(true)}>
          {status === "approved" ? "Remove from the site" : "Reject"}
        </Button>
      )}
      {account?.role === "operator" ? (
        <AccountStatusAction {...account} name={name} className="h-12 w-full text-base" />
      ) : (
        <p className="text-sm text-muted-foreground">
          This account is no longer a doctor&apos;s. Give it the Doctor role under Users to list it again.
        </p>
      )}
      {message && !rejecting && <FormMessage>{message}</FormMessage>}

      <Dialog
        open={rejecting}
        onOpenChange={setRejecting}
        title={status === "approved" ? "Remove this doctor from the site?" : "Reject this application?"}
        description="The doctor reads your reason, can fix the problem and can apply again."
      >
        <form onSubmit={handleReject} className="space-y-4">
          <TextAreaField
            label="Reason"
            name="reason"
            required
            minLength={10}
            maxLength={500}
            rows={4}
            placeholder="The licence image is too dark to read. Please send a clearer one."
            error={fields.reason}
          />
          {message && <FormMessage>{message}</FormMessage>}
          <Button type="submit" variant="destructive" size="lg" disabled={pending} className="w-full">
            {status === "approved" ? "Remove doctor" : "Reject application"}
          </Button>
        </form>
      </Dialog>
    </div>
  );
}
