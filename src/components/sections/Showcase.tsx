"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { showcase } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

type TabId = (typeof showcase.tabs)[number]["id"];

export function Showcase() {
  const [active, setActive] = React.useState<TabId>("calls");
  const reduce = useReducedMotion();
  const tabs = showcase.tabs;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === active);
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(tabs[next].id);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  };

  return (
    <Section id="showcase" tone="surface" labelledBy="showcase-title" className="overflow-hidden">
      <SectionHeading id="showcase-title" eyebrow={showcase.eyebrow} title={showcase.title} description={showcase.description} />

      <Reveal className="mt-12">
        <div role="tablist" aria-label="Product views" onKeyDown={onKeyDown} className="inline-flex gap-1 rounded-pill border border-border bg-paper p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={active === t.id ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={cn(
                "flex items-center gap-2 rounded-pill px-5 py-2.5 text-[0.95rem] font-semibold transition",
                active === t.id ? "bg-ink text-paper shadow-soft" : "text-muted hover:text-ink",
              )}
            >
              <Icon name={t.icon} className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative mt-6 rounded-media border border-border bg-paper p-3 shadow-lift sm:p-5">
          {/* window chrome */}
          <div className="mb-3 flex items-center gap-2 px-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 hidden rounded-full bg-ink/5 px-4 py-1 text-[0.75rem] text-muted sm:block">app.pearly.example/{active}</span>
          </div>
          <div className="relative min-h-[22rem] overflow-hidden rounded-card bg-surface sm:min-h-[26rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                role="tabpanel"
                id={`panel-${active}`}
                aria-labelledby={`tab-${active}`}
                tabIndex={0}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="p-4 sm:p-6"
              >
                {active === "calls" && <CallsMock />}
                {active === "calendar" && <CalendarMock />}
                {active === "insights" && <InsightsMock />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

const statusStyle: Record<string, string> = {
  Booked: "bg-success/15 text-success",
  Urgent: "bg-danger/15 text-danger",
  Rescheduled: "bg-primary/15 text-accent",
  "Follow-up": "bg-ink/10 text-ink",
};

function CallsMock() {
  return (
    <ul className="divide-y divide-border">
      {showcase.calls.map((c) => (
        <li key={c.name} className="flex items-center gap-4 py-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/15 font-display font-bold text-accent" aria-hidden="true">
            {c.name.split(" ").map((p) => p[0]).join("")}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold leading-tight">{c.name}</p>
            <p className="truncate text-small text-muted">{c.summary}</p>
          </div>
          <div className="hidden text-right text-small text-muted sm:block">
            <p>{c.time}</p>
            <p>{c.dur}</p>
          </div>
          <span className={cn("rounded-full px-3 py-1 text-[0.78rem] font-semibold", statusStyle[c.status])}>{c.status}</span>
        </li>
      ))}
    </ul>
  );
}

function CalendarMock() {
  const { days, hours, slots } = showcase.calendar;
  return (
    <div>
      <div className="grid grid-cols-[3.5rem_repeat(5,1fr)] gap-1.5 text-center text-small">
        <span />
        {days.map((d) => (
          <span key={d} className="pb-1 font-semibold text-muted">
            {d}
          </span>
        ))}
        {hours.map((h, hi) => (
          <React.Fragment key={h}>
            <span className="pr-2 pt-3 text-right text-[0.75rem] text-muted">{h}</span>
            {days.map((d, di) => {
              const slot = slots.find((s) => s[0] === di && s[1] === hi);
              return (
                <div
                  key={`${d}-${h}`}
                  className={cn(
                    "flex h-12 items-center justify-center rounded-lg border text-[0.72rem] font-semibold sm:h-14 sm:text-small",
                    !slot && "border-dashed border-border",
                    slot && slot[3] && "border-transparent bg-primary text-primary-foreground",
                    slot && !slot[3] && "border-transparent bg-ink/[0.07] text-ink",
                  )}
                >
                  {slot ? slot[2] : ""}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-small text-muted">
        <span className="h-3 w-3 rounded bg-primary" aria-hidden="true" /> Booked by Pearly
        <span className="ml-4 h-3 w-3 rounded bg-ink/15" aria-hidden="true" /> Booked by your team
      </p>
    </div>
  );
}

function InsightsMock() {
  const { kpis, bars, barLabels, barTitle } = showcase.insights;
  const max = Math.max(...bars);
  return (
    <div>
      <dl className="grid gap-3 sm:grid-cols-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-card border border-border p-4">
            <dt className="text-small text-muted">{k.label}</dt>
            <dd className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold">{k.value}</span>
              <span className="text-small font-semibold text-success">{k.delta}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mb-3 mt-6 text-small font-semibold">{barTitle}</p>
      <div className="flex h-44 items-end gap-2 sm:gap-3" role="img" aria-label={`${barTitle}: rising from ${bars[0]} to ${bars[bars.length - 1]} over twelve months`}>
        {bars.map((b, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(b / max) * 100}%` }}
              transition={{ duration: 0.6, delay: i * 0.04, ease: "easeOut" }}
              className={cn("w-full rounded-t-md", i === bars.length - 1 ? "bg-primary" : "bg-primary/35")}
            />
            <span className="text-[0.7rem] text-muted">{barLabels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
