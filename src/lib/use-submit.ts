"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ApiError } from "./api";

/** Runs one change on the server: shows a toast, reloads the page's data, or keeps the problems for the form. */
export function useSubmit() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});

  async function submit(send: () => Promise<{ message: string }>): Promise<boolean> {
    setPending(true);
    setMessage(null);
    setFields({});
    try {
      const result = await send();
      toast.success(result.message);
      router.refresh();
      return true;
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      setFields(error.fields);
      setMessage(error.message);
      return false;
    } finally {
      setPending(false);
    }
  }

  return { submit, pending, message, fields };
}
