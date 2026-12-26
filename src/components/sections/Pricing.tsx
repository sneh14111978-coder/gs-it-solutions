"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { pricing } from "@/lib/content";
import { cn, currency } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { PricingToggle, type Billing } from "@/components/ui/PricingToggle";

export function Pricing() {
  const [billing, setBilling] = React.useState<Billing>("annual");

  return (
    <Section id="pricing" labelledBy="pricing-title">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading id="pricing-title" eyebrow={pricing.eyebrow} title={pricing.title} description={pricing.description} />
        <Reveal>
          <PricingToggle value={billing} onChange={setBilling} badge={pricing.annualBadge} />
        </Reveal>
      </div>

      <ul className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
        {pricing.tiers.map((t, i) => {
          // Annual = 10 months billed for 12 ("2 months free"), shown as a per-month price.
          const perMonth = billing === "annual" ? Math.round((t.monthly * 10) / 12) : t.monthly;
          return (
            <li key={t.id} className="contents">
              <Reveal delay={i * 0.08} className="h-full">
                <Card
                  className={cn(
                    "relative flex h-full flex-col p-8",
                    t.highlight && "border-primary bg-surface shadow-lift ring-2 ring-primary lg:-my-4 lg:py-12",
                  )}
                >
                  {"badge" in t && t.badge && (
                    <span className="absolute -top-3 left-8 rounded-pill bg-primary px-4 py-1 text-small font-bold text-primary-foreground">{t.badge}</span>
                  )}
                  <h3 className="text-h3">{t.name}</h3>
                  <p className="mt-1 text-small text-muted">{t.blurb}</p>

                  <p className="mt-6 flex items-baseline gap-1" aria-live="polite">
                    {"from" in t && t.from && <span className="mr-1 text-small text-muted">from</span>}
                    <span className="font-display text-[3.25rem] font-extrabold leading-none tracking-tight">{currency(perMonth)}</span>
                    <span className="text-muted">{t.unit}</span>
                  </p>
                  <p className="mt-1 h-5 text-small text-muted">
                    {billing === "annual" ? `Billed ${currency(t.monthly * 10)} per year` : "Billed monthly"}
                  </p>

                  <ul className="my-7 flex-1 space-y-3">
                    {t.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <ButtonLink href="#contact" variant={t.highlight ? "primary" : "outline"} size="md" arrow className="w-full">
                    {t.cta}
                  </ButtonLink>
                </Card>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-small text-muted">{pricing.footnote}</p>
    </Section>
  );
}
