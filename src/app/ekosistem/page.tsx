import type { Metadata } from "next";
import { PageHero, Reveal, Section } from "@/components/site/ui";
import { BranchGrid, SectionHead } from "@/components/site/sections";
import { branches, groups } from "@/content/site";

export const metadata: Metadata = { title: "Ekosistem" };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Ecosystem"
        title="Ekosistem"
        lead="Eğitim, araştırma, girişimcilik, teknoloji, sermaye, medya ve topluluk. Her faaliyet kolunun kendine özgü bir adı ve varoluş amacı vardır; hepsi aynı insan anlayışından beslenir."
      />
      <Section id="faaliyetler" tone="light">
        <BranchGrid />
      </Section>
      <Section id="yapi" tone="dark">
        <SectionHead
          eyebrow="Kurumsal yapı"
          title="Ekosistemin organizasyon şeması."
          lead="Scientia, Creatio ve Communitas üç organizasyonel üst başlıktır. Kurum büyüdükçe organizasyonun yönetilmesini kolaylaştırırlar."
        />
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {(["scientia", "creatio", "communitas", "vizyon"] as const).map((g, i) => (
            <div key={g} className="bg-surface p-7">
              <Reveal delay={i * 0.06}>
                <p className="font-display text-2xl">{groups[g].title}</p>
                <p className="mt-1 text-sm text-ink-2">{groups[g].sub}</p>
                <ul className="mt-6 space-y-2">
                  {branches.filter((b) => b.group === g).map((b) => (
                    <li key={b.slug} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-pella" />
                      {b.name}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
