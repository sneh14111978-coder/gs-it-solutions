"use client";

import * as React from "react";
import { roi } from "@/lib/content";
import { currency, number } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

export function ROICalculator() {
  const f = roi.fields;
  const a = roi.assumptions;
  const [calls, setCalls] = React.useState<number>(f.calls.initial);
  const [missed, setMissed] = React.useState<number>(f.missed.initial);
  const [value, setValue] = React.useState<number>(f.value.initial);

  const missedCalls = Math.round(calls * (missed / 100));
  const inquiries = missedCalls * a.newPatientShare;
  const patients = inquiries * a.recoveryRate * a.conversionRate;
  const revenue = Math.round(patients * value);
  const multiple = revenue / a.comparePlanPrice;

  return (
    <Section id="results" labelledBy="roi-title">
      <SectionHeading id="roi-title" eyebrow={roi.eyebrow} title={roi.title} description={roi.description} />

      <Reveal className="mt-12">
        <Card interactive={false} className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14">
          <form className="space-y-8 lg:col-span-7" onSubmit={(e) => e.preventDefault()} aria-label="ROI calculator inputs">
            <Slider id="roi-calls" label={f.calls.label} min={f.calls.min} max={f.calls.max} step={f.calls.step} value={calls} onChange={setCalls} display={number(calls)} />
            <Slider id="roi-missed" label={f.missed.label} min={f.missed.min} max={f.missed.max} step={f.missed.step} value={missed} onChange={setMissed} display={`${missed}%`} hint={`${number(missedCalls)} missed calls a month`} />
            <Slider id="roi-value" label={f.value.label} min={f.value.min} max={f.value.max} step={f.value.step} value={value} onChange={setValue} display={currency(value)} />
          </form>

          <div className="flex flex-col justify-between rounded-media bg-inverse p-7 text-inverse-foreground lg:col-span-5">
            <div>
              <p className="text-small font-semibold uppercase tracking-[0.14em] text-inverse-foreground/60">Estimated revenue recovered</p>
              <p
                className="mt-3 font-display text-[clamp(2.75rem,6vw,4.25rem)] font-extrabold leading-none tracking-tight text-primary"
                aria-live="polite"
                aria-atomic="true"
              >
                {currency(revenue)}
                <span className="ml-1 text-xl font-semibold text-inverse-foreground/60">/mo</span>
              </p>
              <p className="mt-4 text-inverse-foreground/75">
                That's about <strong className="text-inverse-foreground">{patients.toFixed(1)} extra patients</strong> a month
                {multiple >= 1 && (
                  <>
                    , or roughly <strong className="text-inverse-foreground">{multiple.toFixed(0)}×</strong> the cost of our Growth plan
                  </>
                )}
                .
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink href="#contact" variant="primary" size="md" arrow className="w-full">
                Get my exact numbers
              </ButtonLink>
              <p className="mt-4 text-[0.8rem] leading-snug text-inverse-foreground/55">{roi.disclaimer}</p>
            </div>
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}

function Slider({
  id,
  label,
  min,
  max,
  step,
  value,
  onChange,
  display,
  hint,
}: {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (n: number) => void;
  display: string;
  hint?: string;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-2xl font-bold text-accent">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--fill" as string]: `${fill}%` }}
        aria-valuetext={display}
      />
      <div className="mt-2 flex justify-between text-small text-muted">
        <span>{hint ?? ""}</span>
      </div>
    </div>
  );
}
