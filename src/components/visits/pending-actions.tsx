"use client";

import { useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { startPayment } from "@/components/booking/start-payment";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { api, ApiError } from "@/lib/api";
import { useSubmit } from "@/lib/use-submit";

/** Pay for or cancel a booking that is not paid yet. */
export function PendingActions({ id, doctor }: { id: string; doctor: string }) {
  const { submit, pending, message } = useSubmit();
  const [asking, setAsking] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);

  async function pay() {
    setPaying(true);
    setPayError(null);
    try {
      await startPayment(id); // the button stays busy while the payment page opens
    } catch (error) {
      setPaying(false);
      if (!(error instanceof ApiError)) throw error;
      setPayError(error.message);
    }
  }

  async function cancel() {
    if (await submit(() => api(`/appointments/${id}/cancel`, { method: "POST" }))) setAsking(false);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button disabled={paying} onClick={() => void pay()}>
          {paying ? "One moment" : "Pay now"}
        </Button>
        <Button variant="outline" disabled={paying} onClick={() => setAsking(true)}>
          Cancel booking
        </Button>
      </div>
      {payError && <FormMessage>{payError}</FormMessage>}
      <Dialog
        open={asking}
        onOpenChange={setAsking}
        title="Cancel this booking?"
        description={`Your slot with ${doctor} opens for other patients at once.`}
      >
        {message && (
          <div className="mb-4">
            <FormMessage>{message}</FormMessage>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <Button variant="destructive" disabled={pending} onClick={() => void cancel()}>
            {pending ? "Cancelling" : "Cancel booking"}
          </Button>
          <Button variant="outline" onClick={() => setAsking(false)}>
            Keep it
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
