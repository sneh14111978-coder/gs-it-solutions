import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { legal } from "@/lib/content";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Container } from "./ui/Container";

export function LegalPage({ title, sections }: { title: string; sections: readonly (readonly [string, string])[] }) {
  return (
    <>
      <Header />
      <main id="main" className="bg-paper pb-24 pt-[calc(var(--header-h)+4rem)]">
        <Container className="max-w-3xl">
          <Link href="/" className="inline-flex items-center gap-2 text-small text-muted hover:text-ink">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to home
          </Link>
          <h1 className="mt-6 text-h2">{title}</h1>
          <p className="mt-2 text-small text-muted">Last updated {legal.updated}</p>
          <div className="mt-10 space-y-8">
            {sections.map(([h, p]) => (
              <section key={h}>
                <h2 className="text-h3">{h}</h2>
                <p className="mt-2 text-muted">{p}</p>
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
