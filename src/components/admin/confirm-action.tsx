"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { api } from "@/lib/api";
import { useSubmit } from "@/lib/use-submit";

interface ConfirmActionProps {
  /** The words on the button that opens the question. */
  label: ReactNode;
  ariaLabel?: string;
  title: string;
  description: string;
  confirm: string;
  request: { path: string; method: "POST" | "PATCH" | "DELETE"; body?: Record<string, string> };
  /** Something the admin must type first. It is added to the request under its name. */
  input?: { name: string; label: string; placeholder: string; minLength: number; maxLength: number };
  harmless?: boolean;
  className?: string;
}

/** A button that asks before it changes something on the server. */
export function ConfirmAction(props: ConfirmActionProps) {
  const { label, ariaLabel, title, description, confirm, request, input, harmless, className } = props;
  const { submit, pending, message, fields } = useSubmit();
  const [open, setOpen] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const typed = Object.fromEntries(new FormData(event.currentTarget));
    const body = request.body || input ? { ...request.body, ...typed } : undefined;
    if (await submit(() => api(request.path, { method: request.method, body }))) setOpen(false);
  }

  return (
    <>
      <Button variant="outline" aria-label={ariaLabel} className={className} onClick={() => setOpen(true)}>
        {label}
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title={title} description={description}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {input && (
            <Field
              name={input.name}
              label={input.label}
              placeholder={input.placeholder}
              minLength={input.minLength}
              maxLength={input.maxLength}
              required
              autoComplete="off"
              error={fields[input.name]}
            />
          )}
          {message && <FormMessage>{message}</FormMessage>}
          <div className="flex flex-wrap justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Go back
            </Button>
            <Button type="submit" variant={harmless ? "default" : "destructive"} disabled={pending}>
              {pending ? "One moment" : confirm}
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}
