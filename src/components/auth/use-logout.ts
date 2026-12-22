"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "./auth-provider";

export function useLogout() {
  const router = useRouter();
  const { setUser } = useAuth();

  return async function logout() {
    try {
      const { message } = await api("/auth/logout", { method: "POST" });
      setUser(null);
      toast.success(message);
      router.replace("/");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Logging out did not work. Please try again.");
    }
  };
}
