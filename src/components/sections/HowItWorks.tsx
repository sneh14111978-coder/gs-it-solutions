import { howItWorks } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { VideoPlayer } from "./VideoPlayer";

export function HowItWorks() {
  const { steps, video } = howItWorks;
  return (
    <Section id="how-it-works" tone="surface" labelledBy="how-title">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          {/* Sticky heading on desktop while the steps scroll past */}
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <SectionHeading id="how-title" eyebrow={howItWorks.eyebrow} title={howItWorks.title} description={howItWorks.description} />
          </div>
        </div>

        <ol className="space-y-6 lg:col-span-7 lg:space-y-8">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={0.05}>
                <Card className="relative flex gap-6 p-7 sm:p-9">
                  <span aria-hidden="true" className="font-display text-[clamp(3.5rem,8vw,5.5rem)] font-extrabold leading-none text-primary/25">
                    {i + 1}
                  </span>
                  <div>
                    <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-primary/12 text-accent">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="text-h3">
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-md text-muted">{s.text}</p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mt-16 md:mt-24">
        <VideoPlayer src={video.src} poster={video.poster} title={video.title} fallback={video.fallback} />
      </Reveal>
    </Section>
  );
}
