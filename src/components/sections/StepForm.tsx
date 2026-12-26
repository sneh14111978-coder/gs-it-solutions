"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { leadForm } from "@/lib/content";
import { leadSchema, type LeadValues } from "@/lib/lead-schema";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Turnstile } from "@/components/Turnstile";

type FieldName = keyof LeadValues;
const stepFields: FieldName[][] = [["intent"], ["name"], ["email"], ["message", "consent"]];
const LAST = stepFields.length - 1;

const inputClass =
  "w-full rounded-2xl border border-inverse-foreground/25 bg-white/5 px-5 py-4 text-[1.125rem] text-inverse-foreground placeholder:text-inverse-foreground/40 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/60 aria-[invalid=true]:border-danger";

export function StepForm() {
  const reduce = useReducedMotion();
  const [step, setStep] = React.useState(0);
  const [dir, setDir] = React.useState(1);
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [token, setToken] = React.useState<string | null>(null);
  const [resetKey, setResetKey] = React.useState(0);
  const [tokenError, setTokenError] = React.useState(false);
  const stepRef = React.useRef<HTMLDivElement>(null);
  const interacted = React.useRef(false);
  const needsToken = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  const {
    register,
    trigger,
    handleSubmit,
    watch,
    setFocus,
    formState: { errors },
  } = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", message: "", consent: false, website: "" },
  });

  const intent = watch("intent");

  // Move focus into the new step after the slide transition begins.
  React.useEffect(() => {
    if (!interacted.current || status === "success") return;
    const t = setTimeout(() => {
      stepRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
    }, reduce ? 0 : 280);
    return () => clearTimeout(t);
  }, [step, status, reduce]);

  const goTo = (next: number) => {
    interacted.current = true;
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  const next = async () => {
    const ok = await trigger(stepFields[step]);
    if (!ok) {
      const first = stepFields[step][0];
      if (first !== "intent") setFocus(first);
      return;
    }
    goTo(step + 1);
  };

  const submit = async (values: LeadValues) => {
    if (needsToken && !token) {
      setTokenError(true);
      return;
    }
    setTokenError(false);
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken: token ?? undefined }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
    } catch {
      setStatus("error");
      setResetKey((k) => k + 1);
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < LAST) void next();
    else void handleSubmit(submit)(e);
  };

  const err = (name: FieldName) => errors[name]?.message as string | undefined;
  const slide = {
    initial: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: 48 * d }),
    animate: { opacity: 1, x: 0 },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: -48 * d }),
  };

  return (
    <Section id="contact" tone="inverse" labelledBy="contact-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-primary/20 blur-3xl" />
      <div className="relative grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" eyebrow={leadForm.eyebrow} title={leadForm.title} description={leadForm.description} />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-media border border-inverse-foreground/15 bg-white/[0.04] p-6 sm:p-10">
            {status === "success" ? (
              <Success />
            ) : (
              <form onSubmit={onSubmit} noValidate aria-label="Contact form">
                {/* Progress */}
                <div className="mb-8 flex items-center justify-between gap-4">
                  <ol className="flex gap-2" aria-label="Progress">
                    {stepFields.map((_, i) => (
                      <li
                        key={i}
                        aria-current={i === step ? "step" : undefined}
                        className={cn("h-2.5 rounded-full transition-all duration-300", i === step ? "w-8 bg-primary" : i < step ? "w-2.5 bg-primary/60" : "w-2.5 bg-inverse-foreground/25")}
                      >
                        <span className="sr-only">
                          Step {i + 1} of {stepFields.length}
                          {i < step ? " (done)" : ""}
                        </span>
                      </li>
                    ))}
                  </ol>
                  {step > 0 && (
                    <button type="button" onClick={() => goTo(step - 1)} className="inline-flex items-center gap-1.5 rounded-md text-small text-inverse-foreground/70 underline-offset-4 hover:text-inverse-foreground hover:underline">
                      <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back
                    </button>
                  )}
                </div>

                {/* Honeypot: hidden from people and assistive tech */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                  </label>
                </div>

                <div ref={stepRef} className="min-h-[15rem]">
                  <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div key={step} custom={dir} variants={slide} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.28, ease: "easeOut" }}>
                      {step === 0 && (
                        <fieldset>
                          <legend className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">{leadForm.steps[0].label}</legend>
                          <p id="help-0" className="mt-2 text-inverse-foreground/65">
                            {leadForm.steps[0].helper}
                          </p>
                          <div className="mt-6 flex flex-wrap gap-3" role="radiogroup" aria-describedby="help-0 err-intent">
                            {leadForm.intents.map((o, i) => (
                              <label
                                key={o.value}
                                className={cn(
                                  "cursor-pointer rounded-pill border px-6 py-3.5 text-[1.0625rem] font-semibold transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                                  intent === o.value
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-inverse-foreground/30 hover:border-inverse-foreground",
                                )}
                              >
                                <input type="radio" value={o.value} className="sr-only" {...(i === 0 ? { "data-autofocus": true } : {})} {...register("intent")} />
                                {o.label}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                      )}

                      {step === 1 && (
                        <div>
                          <label htmlFor="lead-name" className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">
                            {leadForm.steps[1].label}
                          </label>
                          <p id="help-1" className="mb-6 mt-2 text-inverse-foreground/65">
                            {leadForm.steps[1].helper}
                          </p>
                          <input id="lead-name" type="text" autoComplete="name" placeholder="Alex Morgan" data-autofocus aria-invalid={Boolean(errors.name)} aria-describedby="help-1 err-name" className={inputClass} {...register("name")} />
                        </div>
                      )}

                      {step === 2 && (
                        <div>
                          <label htmlFor="lead-email" className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">
                            {leadForm.steps[2].label}
                          </label>
                          <p id="help-2" className="mb-6 mt-2 text-inverse-foreground/65">
                            {leadForm.steps[2].helper}
                          </p>
                          <input id="lead-email" type="email" autoComplete="email" inputMode="email" placeholder="alex@yourclinic.com" data-autofocus aria-invalid={Boolean(errors.email)} aria-describedby="help-2 err-email" className={inputClass} {...register("email")} />
                        </div>
                      )}

                      {step === 3 && (
                        <div>
                          <label htmlFor="lead-message" className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">
                            {leadForm.steps[3].label}
                          </label>
                          <p id="help-3" className="mb-6 mt-2 text-inverse-foreground/65">
                            {leadForm.steps[3].helper}
                          </p>
                          <textarea
                            id="lead-message"
                            rows={4}
                            placeholder="We have 3 locations and miss about 30 calls a week…"
                            data-autofocus
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby="help-3 err-message"
                            className={cn(inputClass, "resize-y")}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                                e.preventDefault();
                                e.currentTarget.form?.requestSubmit();
                              }
                            }}
                            {...register("message")}
                          />
                          <div aria-live="polite" id="err-message" className="min-h-[1.5rem] pt-2 text-small text-danger">{err("message")}</div>

                          <label className="mt-2 flex cursor-pointer items-start gap-3 text-small text-inverse-foreground/80">
                            <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#FF4B2B]" aria-invalid={Boolean(errors.consent)} aria-describedby="err-consent" {...register("consent")} />
                            <span>
                              {leadForm.consent}{" "}
                              <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
                                Privacy policy
                              </Link>
                            </span>
                          </label>
                          <div aria-live="polite" id="err-consent" className="min-h-[1.5rem] pt-1 text-small text-danger">{err("consent")}</div>

                          <Turnstile onToken={(t) => { setToken(t); if (t) setTokenError(false); }} resetKey={resetKey} />
                          <p className="mt-3 text-[0.78rem] text-inverse-foreground/50">{leadForm.captchaNotice}</p>
                          <div aria-live="polite" className="min-h-[1.25rem] pt-2 text-small text-danger">
                            {tokenError && "Please wait for the security check to finish, then send again."}
                            {status === "error" && leadForm.error}
                          </div>
                        </div>
                      )}

                      {/* Inline errors for steps 0–2 (announced politely) */}
                      {step < 3 && (
                        <div aria-live="polite" id={`err-${["intent", "name", "email"][step]}`} className="min-h-[1.5rem] pt-3 text-small text-danger">
                          {err(stepFields[step][0])}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    variant="primary"
                    arrow={status !== "submitting"}
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> Sending…
                      </>
                    ) : step === LAST ? (
                      "Send it"
                    ) : (
                      "Continue"
                    )}
                  </Button>
                  <span className="hidden text-small text-inverse-foreground/50 sm:inline">
                    {step < LAST ? "or press Enter ↵" : ""}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Mascot placeholder: a friendly tooth. Swap for your own illustration. */
function Success() {
  return (
    <div className="py-6 text-center" role="status">
      <motion.svg
        initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        viewBox="0 0 120 120"
        className="mx-auto h-36 w-36"
        aria-hidden="true"
      >
        <ellipse cx="60" cy="108" rx="34" ry="6" fill="rgba(255,255,255,.12)" />
        <path d="M30 40c0-14 11-22 25-22 4 0 5 1 10 1s6-1 10-1c14 0 25 8 25 22 0 12-5 18-7 32-1 9-3 26-10 26-6 0-6-17-10-27-1.500-4-3-5-8-5s-6.500 1-8 5c-4 10-4 27-10 27-7 0-9-17-10-26-2-14-7-20-7-32Z" fill="#FFF8F1" />
        <circle cx="47" cy="52" r="4.500" fill="#121212" />
        <circle cx="73" cy="52" r="4.500" fill="#121212" />
        <path d="M48 64c4 6 20 6 24 0" fill="none" stroke="#121212" strokeWidth="4" strokeLinecap="round" />
        <circle cx="38" cy="62" r="5" fill="#FF4B2B" opacity=".35" />
        <circle cx="82" cy="62" r="5" fill="#FF4B2B" opacity=".35" />
      </motion.svg>
      <h3 className="mt-4 flex items-center justify-center gap-2 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold">
        <Check aria-hidden="true" className="h-7 w-7 text-success" />
        {leadForm.success.title}
      </h3>
      <p className="mx-auto mt-3 max-w-md text-inverse-foreground/75">{leadForm.success.text}</p>
    </div>
  );
}
