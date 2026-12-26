import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { RichTitle } from "./RichTitle";

type Tone = "default" | "surface" | "inverse";

const tones: Record<Tone, string> = {
  default: "bg-paper text-ink",
  surface: "bg-surface text-ink",
  inverse: "bg-inverse text-inverse-foreground",
};

export function Section({
  id,
  tone = "default",
  className,
  containerClassName,
  wide,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  wide?: boolean;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-16 md:py-24 lg:py-32 xl:py-40", tones[tone], className)}>
      <Container wide={wide} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <p className="mb-4 text-small font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 id={id} className="text-balance text-h2">
          <RichTitle text={title} />
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 max-w-2xl text-body text-muted [.bg-inverse_&]:text-inverse-foreground/70">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
