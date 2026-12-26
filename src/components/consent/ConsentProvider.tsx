"use client";

import * as React from "react";
import { readConsent, writeConsent, type Consent } from "@/lib/consent";

type Ctx = {
  consent: Consent | null;
  ready: boolean;
  prefsOpen: boolean;
  setPrefsOpen: (open: boolean) => void;
  acceptAll: () => void;
  rejectAll: () => void;
  save: (c: Omit<Consent, "necessary">) => void;
  openPreferences: () => void;
};

const ConsentContext = React.createContext<Ctx | null>(null);

export function useConsent() {
  const ctx = React.useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside <ConsentProvider>");
  return ctx;
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = React.useState<Consent | null>(null);
  const [ready, setReady] = React.useState(false);
  const [prefsOpen, setPrefsOpen] = React.useState(false);

  React.useEffect(() => {
    setConsent(readConsent());
    setReady(true);
  }, []);

  const commit = React.useCallback((c: Omit<Consent, "necessary">) => {
    const next: Consent = { necessary: true, ...c };
    writeConsent(next);
    setConsent(next);
    setPrefsOpen(false);
  }, []);

  const value = React.useMemo<Ctx>(
    () => ({
      consent,
      ready,
      prefsOpen,
      setPrefsOpen,
      acceptAll: () => commit({ analytics: true, marketing: true, preferences: true }),
      rejectAll: () => commit({ analytics: false, marketing: false, preferences: false }),
      save: commit,
      openPreferences: () => setPrefsOpen(true),
    }),
    [consent, ready, prefsOpen, commit],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
