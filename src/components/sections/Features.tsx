import { features } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

export function Features() {
  return (
    <Section id="product" labelledBy="features-title">
      <SectionHeading id="features-title" eyebrow={features.eyebrow} title={features.title} />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.items.map((f, i) => (
          <li key={f.title} className="contents">
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <Card className="h-full p-7">
                <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <h3 className="text-h3">{f.title}</h3>
                <p className="mt-2 text-muted">{f.text}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
