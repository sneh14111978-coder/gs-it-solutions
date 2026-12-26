import { problems } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

/** Decorative illustration built from CSS shapes, one palette per card. */
const palettes = [
  "from-primary/90 to-[#ff9a6b]",
  "from-[#1d2a5b] to-[#4a5fc1]",
  "from-[#0f766e] to-[#5eead4]",
];

export function Problem() {
  return (
    <Section id="problem" labelledBy="problem-title" className="overflow-hidden">
      <SectionHeading id="problem-title" eyebrow={problems.eyebrow} title={problems.title} description={problems.description} />

      <Reveal delay={0.1} className="-mx-5 mt-14 sm:-mx-8">
        <div
          role="region"
          aria-label="Common front-desk problems. Scroll horizontally for more."
          tabIndex={0}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 pt-2 sm:px-8 md:grid md:grid-cols-3 md:overflow-visible"
        >
          {problems.items.map((p, i) => (
            <Card key={p.title} className="group w-[82%] max-w-[420px] shrink-0 snap-center overflow-hidden sm:w-[60%] md:w-auto md:max-w-none">
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${palettes[i]}`} aria-hidden="true">
                <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]">
                  <span className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/20" />
                  <span className="absolute -bottom-12 left-6 h-40 w-40 rounded-full bg-black/10" />
                  <span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-white/90 text-ink shadow-lift">
                    <Icon name={p.icon} className="h-11 w-11" />
                  </span>
                  <span className="absolute bottom-5 right-5 rounded-full bg-black/25 px-3 py-1 text-small font-semibold text-white backdrop-blur">
                    {p.stat}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-h3">{p.title}</h3>
                <p className="mt-2 text-muted">{p.text}</p>
                <p className="mt-4 text-small font-semibold text-accent">
                  {p.stat} <span className="font-normal text-muted">{p.statNote}</span>
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
