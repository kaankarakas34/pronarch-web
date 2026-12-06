import type { Metadata } from "next";
import { PageHero, Reveal, Section } from "@/components/site/ui";
import { SectionHead } from "@/components/site/sections";
import { concepts, conceptsNote } from "@/content/site";

export const metadata: Metadata = { title: "Bilgi ve Yayınlar" };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge & Publications"
        title="Bilgi ve yayınlar"
        lead="Phronarch'ın ürettiği bilginin toplumla buluştuğu alan. Makaleler, kitaplar, araştırmalar, podcast ve videolar yayına hazırlanıyor."
      />
      <Section id="kavramlar" tone="light">
        <SectionHead
          eyebrow="Kavram kütüphanesi"
          title="Phronarch'a ait kavramlar ve metodolojiler."
          lead="Zaman içinde makalelere, kitaplara, araştırmalara, eğitim programlarına ve kurumlara uygulanabilir metodolojilere dönüşebilir."
        />
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
          {concepts.map((c, i) => (
            <li key={c.name} className="bg-surface p-7">
              <Reveal delay={(i % 2) * 0.05}>
                <h3 className="text-xl">{c.name}</h3>
                <p className="mt-2 text-ink-2">{c.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl border-l-2 border-pella pl-5 text-ink-2">{conceptsNote}</p>
      </Section>
    </>
  );
}
