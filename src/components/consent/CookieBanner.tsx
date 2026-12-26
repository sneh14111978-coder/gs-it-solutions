"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Switch from "@radix-ui/react-switch";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useConsent } from "./ConsentProvider";

const categories = [
  { key: "necessary", title: "Necessary", text: "Keep the site secure and remember your cookie choice. Always on.", locked: true },
  { key: "analytics", title: "Analytics", text: "Anonymous usage stats that help us improve the site.", locked: false },
  { key: "marketing", title: "Marketing", text: "Lets us measure campaigns and show relevant ads elsewhere.", locked: false },
  { key: "preferences", title: "Preferences", text: "Remembers settings such as language or display choices.", locked: false },
] as const;

export function CookieBanner() {
  const { consent, ready, acceptAll, rejectAll, prefsOpen, setPrefsOpen, openPreferences, save } = useConsent();
  const reduce = useReducedMotion();
  const showBanner = ready && consent === null && !prefsOpen;

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-labelledby="cookie-title"
            aria-describedby="cookie-desc"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 40 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 z-[60] rounded-t-media border border-border bg-surface p-5 shadow-lift sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-sm sm:rounded-media sm:p-6"
          >
            <div className="flex items-center gap-2">
              <Cookie aria-hidden="true" className="h-5 w-5 text-accent" />
              <h2 id="cookie-title" className="font-display text-lg font-bold">
                Cookies, but make it honest
              </h2>
            </div>
            <p id="cookie-desc" className="mt-2 text-small text-muted">
              We use necessary cookies to run the site. With your OK we'd also like analytics, marketing and preference cookies.
              Reject is just as easy as accept.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" variant="primary" onClick={acceptAll}>
                Accept
              </Button>
              <Button size="sm" variant="outline" onClick={rejectAll}>
                Reject
              </Button>
              <Button size="sm" variant="ghost" onClick={openPreferences}>
                Customize
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <PreferencesModal open={prefsOpen} onOpenChange={setPrefsOpen} onSave={save} initial={consent} />
    </>
  );
}

function PreferencesModal({
  open,
  onOpenChange,
  onSave,
  initial,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSave: (c: { analytics: boolean; marketing: boolean; preferences: boolean }) => void;
  initial: { analytics: boolean; marketing: boolean; preferences: boolean } | null;
}) {
  const [state, setState] = React.useState({ analytics: false, marketing: false, preferences: false });

  React.useEffect(() => {
    if (open) setState({ analytics: initial?.analytics ?? false, marketing: initial?.marketing ?? false, preferences: initial?.preferences ?? false });
  }, [open, initial]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-ink/50 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[80] max-h-[90vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-media border border-border bg-surface p-6 shadow-lift sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-display text-2xl font-bold">Cookie settings</Dialog.Title>
              <Dialog.Description className="mt-1 text-small text-muted">
                Choose what you're comfortable with. You can change this any time from the footer.
              </Dialog.Description>
            </div>
            <Dialog.Close className="rounded-full p-2 hover:bg-ink/5" aria-label="Close cookie settings">
              <X aria-hidden="true" className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <ul className="mt-6 divide-y divide-border">
            {categories.map((c) => {
              const checked = c.locked ? true : state[c.key as "analytics" | "marketing" | "preferences"];
              const id = `consent-${c.key}`;
              return (
                <li key={c.key} className="flex items-start justify-between gap-6 py-4">
                  <div>
                    <label htmlFor={id} className="font-semibold">
                      {c.title}
                    </label>
                    <p className="mt-1 text-small text-muted">{c.text}</p>
                  </div>
                  <Switch.Root
                    id={id}
                    checked={checked}
                    disabled={c.locked}
                    onCheckedChange={(v) => setState((s) => ({ ...s, [c.key]: v }))}
                    className="relative mt-1 h-7 w-12 shrink-0 rounded-full bg-ink/20 transition-colors data-[state=checked]:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-6" />
                  </Switch.Root>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => onSave({ analytics: false, marketing: false, preferences: false })}>
              Reject all
            </Button>
            <Button size="sm" variant="primary" onClick={() => onSave(state)}>
              Save choices
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
