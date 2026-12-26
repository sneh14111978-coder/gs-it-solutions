import { faq } from "@/lib/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";

export function FAQ() {
  return (
    <Section id="faq" tone="surface" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-border">
            {faq.items.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  );
}
