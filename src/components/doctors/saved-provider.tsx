"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { api } from "@/lib/api";

interface SavedState {
  isSaved: (slug: string) => boolean;
  toggle: (slug: string) => Promise<void>;
}

const SavedContext = createContext<SavedState | null>(null);

/** Knows which doctors the patient saved, so every list on the site can mark them. */
export function SavedProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const patient = user !== "loading" && user?.role === "patient" ? user.id : null;
  const [saved, setSaved] = useState<{ patient: string | null; slugs: string[] }>({ patient: null, slugs: [] });

  useEffect(() => {
    if (!patient) return;
    let current = true;
    api<{ slugs: string[] }>("/saved/slugs").then(
      ({ data }) => current && setSaved({ patient, slugs: data.slugs }),
      () => undefined, // The buttons still work. They only start as "not saved".
    );
    return () => {
      current = false;
    };
  }, [patient]);

  // After a change of account, the list of the person before must not show.
  const slugs = saved.patient === patient ? saved.slugs : null;

  const toggle = useCallback(
    async (slug: string) => {
      const remove = slugs?.includes(slug) ?? false;
      await api(`/saved/${encodeURIComponent(slug)}`, { method: remove ? "DELETE" : "PUT" });
      setSaved((before) => {
        const others = (before.patient === patient ? before.slugs : []).filter((other) => other !== slug);
        return { patient, slugs: remove ? others : [...others, slug] };
      });
    },
    [patient, slugs],
  );

  const value = useMemo(() => ({ isSaved: (slug: string) => slugs?.includes(slug) ?? false, toggle }), [slugs, toggle]);
  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>;
}

export function useSaved(): SavedState {
  const state = useContext(SavedContext);
  if (!state) throw new Error("useSaved must be used inside SavedProvider");
  return state;
}
