import type { Metadata } from "next";
import { ButtonLink, PageHero, Reveal, Section } from "@/components/site/ui";
import { manifesto } from "@/content/site";

export const metadata: Metadata = { title: "Manifesto" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Manifesto" title={manifesto.title} />
      <Section tone="light">
        <div className="mx-auto max-w-2xl space-y-7 text-xl leading-relaxed">
          {manifesto.paragraphs.map((p, i) => (
            <Reveal key={i}>
              <p className={i === 0 || i === manifesto.paragraphs.length - 1 ? "font-display text-3xl leading-snug" : ""}>{p}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="mt-16 border-t border-line pt-10 font-display text-2xl leading-snug">
              {manifesto.closing}
            </p>
          </Reveal>
          <div className="pt-6">
            <ButtonLink href="/bizden-biri-ol" variant="seal">Bizden Biri Ol</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
