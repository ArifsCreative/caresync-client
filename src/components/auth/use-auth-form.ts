"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { api, ApiError } from "@/lib/api";
import type { User } from "@/lib/user";
import { useAuth } from "./auth-provider";

/** Shared by login, register and the Google role choice: send, show problems, then go to the next page. */
export function useAuthForm(path: string, nextPath: string) {
  const router = useRouter();
  const { setUser } = useAuth();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    setFields({});
    try {
      const body = Object.fromEntries(new FormData(event.currentTarget));
      const result = await api<{ user: User }>(path, { method: "POST", body });
      setUser(result.data.user);
      toast.success(result.message);
      router.replace(nextPath);
      router.refresh();
    } catch (error) {
      setPending(false);
      if (!(error instanceof ApiError)) throw error;
      setFields(error.fields);
      if (Object.keys(error.fields).length === 0) setMessage(error.message);
    }
  }

  return { handleSubmit, pending, message, fields };
}
