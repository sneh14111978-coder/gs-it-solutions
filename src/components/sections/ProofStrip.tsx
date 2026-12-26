import { stats } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function ProofStrip() {
  return (
    <section aria-label="Results at a glance" className="border-y border-border bg-surface py-12 md:py-16">
      <Container>
        <dl className="grid gap-10 sm:grid-cols-3 sm:gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="flex flex-col-reverse justify-end sm:border-l sm:border-border sm:pl-8 sm:first:border-l-0 sm:first:pl-0">
              <dt className="mt-2 text-body font-medium">
                {s.label}
                <span className="block text-small font-normal text-muted">{s.note}</span>
              </dt>
              <dd className="font-display text-[clamp(3rem,7vw,5rem)] font-extrabold leading-none tracking-tight text-accent">
                <Counter to={s.value} prefix={"prefix" in s ? s.prefix : ""} suffix={"suffix" in s ? s.suffix : ""} />
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-10 text-small text-muted">Placeholder figures. Replace with your own verified results.</p>
      </Container>
    </section>
  );
}
