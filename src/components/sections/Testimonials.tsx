import { testimonials } from "@/lib/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

export function Testimonials() {
  return (
    <Section id="testimonials" tone="surface" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {testimonials.items.map((t, i) => (
          <li key={t.name} className="contents">
            <Reveal delay={i * 0.08} className="h-full">
              <Card className="h-full bg-paper p-8">
               <figure className="flex h-full flex-col">
                <svg aria-hidden="true" viewBox="0 0 40 32" className="h-8 w-10 text-primary" fill="currentColor">
                  <path d="M0 32V19.2C0 8.5 5.6 2 15.6 0l1.6 4.8C11.7 6.4 9.2 9.6 9 13.6h7V32H0Zm22.4 0V19.2C22.4 8.5 28 2 38 0l1.6 4.8c-5.5 1.6-8 4.8-8.2 8.8h7V32h-16Z" />
                </svg>
                <blockquote className="mt-5 flex-1 text-[1.125rem] leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-primary/15 font-display font-bold text-accent">
                    {t.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("")}
                  </span>
                  <span>
                    <span className="block font-semibold leading-tight">{t.name}</span>
                    <span className="block text-small text-muted">
                      {t.role}, {t.clinic}
                    </span>
                  </span>
                </figcaption>
               </figure>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
