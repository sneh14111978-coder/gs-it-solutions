"use client";

import { cn } from "@/lib/utils";

export type Billing = "monthly" | "annual";

/** Accessible two-option radio group styled as a pill switch. */
export function PricingToggle({
  value,
  onChange,
  badge,
}: {
  value: Billing;
  onChange: (v: Billing) => void;
  badge: string;
}) {
  const options: { id: Billing; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "annual", label: "Annual" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-pill border border-border bg-surface p-1">
        {options.map((o) => (
          <label
            key={o.id}
            className={cn(
              "cursor-pointer rounded-pill px-6 py-2.5 text-[0.95rem] font-semibold transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
              value === o.id ? "bg-ink text-paper shadow-soft" : "text-muted hover:text-ink",
            )}
          >
            <input
              type="radio"
              name="billing"
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
      <span className="rounded-pill bg-primary px-3 py-1 text-small font-bold text-primary-foreground">{badge}</span>
    </div>
  );
}
