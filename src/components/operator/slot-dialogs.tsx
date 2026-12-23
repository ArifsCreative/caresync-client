"use client";

import type { FormEvent } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { formatDay, formatTime } from "@/lib/format";
import type { OwnSlot } from "@/lib/practice";
import { useSubmit } from "@/lib/use-submit";
import { SlotFields } from "./slot-fields";

interface SlotDialogProps {
  slot: OwnSlot;
  today: string;
  onClose: () => void;
}

const describe = (slot: OwnSlot, today: string) =>
  `${formatDay(slot.date, today)}, ${formatTime(slot.start)} to ${formatTime(slot.end)}`;

export function EditSlotDialog({ slot, today, onClose }: SlotDialogProps) {
  const { submit, pending, message, fields } = useSubmit();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    if (await submit(() => api(`/slots/${slot.id}`, { method: "PATCH", body }))) onClose();
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()} title="Edit slot" description={describe(slot, today)}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <SlotFields values={slot} today={today} errors={fields} />
        {message && <FormMessage>{message}</FormMessage>}
        <Button type="submit" size="lg" disabled={pending} className="w-full">
          {pending ? "Saving" : "Save changes"}
        </Button>
      </form>
    </Dialog>
  );
}

export function RemoveSlotDialog({ slot, today, onClose }: SlotDialogProps) {
  const { submit, pending, message } = useSubmit();

  async function remove() {
    if (await submit(() => api(`/slots/${slot.id}`, { method: "DELETE" }))) onClose();
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      title="Remove this slot?"
      description={`${describe(slot, today)}. Patients will no longer see it.`}
    >
      {message && <FormMessage>{message}</FormMessage>}
      <div className="mt-2 flex justify-end gap-3">
        <Button variant="outline" onClick={onClose}>
          Keep slot
        </Button>
        <Button variant="destructive" disabled={pending} onClick={() => void remove()}>
          {pending ? "Removing" : "Remove slot"}
        </Button>
      </div>
    </Dialog>
  );
}
