"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import type { User } from "@/lib/user";

interface AuthState {
  /** "loading" until the first answer arrives, then a user or null. */
  user: User | null | "loading";
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthState | null>(null);

/** Keeps the navbar in step with the login cookie, also after a refresh or a change in another tab. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthState["user"]>("loading");

  const refresh = useCallback(async () => {
    try {
      const { data } = await api<{ user: User | null }>("/auth/session");
      setUser(data.user);
    } catch {
      // Keep a known login during a short outage. Otherwise show the login buttons.
      setUser((current) => (current === "loading" ? null : current));
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the state changes only after the reply arrives
    void refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [refresh]);

  const value = useMemo(() => ({ user, setUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const state = useContext(AuthContext);
  if (!state) throw new Error("useAuth must be used inside AuthProvider");
  return state;
}
