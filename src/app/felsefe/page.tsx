import type { Metadata } from "next";
import { ButtonLink, Eyebrow, H2, PageHero, Prose, Reveal, Section } from "@/components/site/ui";
import { SectionHead, SixPillars } from "@/components/site/sections";
import { characteristics, collective, philosophy, philosophyIntro, superiorHuman, tagline } from "@/content/site";

export const metadata: Metadata = { title: "Felsefe" };

const cols = [
  { title: "Zihinsel nitelikler", items: characteristics.mental },
  { title: "Karakter nitelikleri", items: characteristics.character },
  { title: "Eylemsel nitelikler", items: characteristics.action },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Philosophical Foundations" title="Felsefe" lead={tagline.philosophy} />

      <Section id="temeller" tone="light">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Felsefi temeller</Eyebrow>
              <H2>İnsan, yaşamı boyunca kendisini yeniden inşa edebilen bir varlıktır.</H2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <Prose paragraphs={philosophyIntro} className="text-lg" />
            </Reveal>
          </div>
        </div>
        <div className="mt-20 space-y-0">
          {philosophy.map((p, i) => (
            <Reveal key={p.id}>
              <article id={p.id} className="grid gap-6 border-t border-line py-10 md:grid-cols-12">
                <h3 className="text-2xl md:col-span-5">
                  <span className="mr-3 font-display text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                  {p.title}
                </h3>
                <Prose paragraphs={p.text} className="md:col-span-6 md:col-start-7" />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="ustun-insan" tone="dark">
        <SectionHead eyebrow={superiorHuman.titleEn} title={superiorHuman.title} lead={superiorHuman.lead} />
        <div className="grid gap-14 lg:grid-cols-12">
          <Prose paragraphs={superiorHuman.body} className="text-lg lg:col-span-6" />
        </div>

        <h3 className="mt-20 text-2xl">Phronarch insanının karakteristik özellikleri</h3>
        <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title} className="bg-surface p-7">
              <p className="font-display text-xl">{c.title}</p>
              <ul className="mt-5 space-y-2 text-ink-2">
                {c.items.map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-pella" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="alti-sutun" tone="light">
        <SectionHead
          eyebrow="The Six Pillars"
          title="Phronarch insanının altı sütunu."
          lead="Altı nitelik aynı yapının eşit derecede gerekli dayanaklarıdır."
        />
        <SixPillars />
        <div className="mt-24 max-w-3xl">
          <Reveal>
            <h3 className="text-2xl">Olasılıktaki mükemmel kombinasyon</h3>
            <Prose paragraphs={superiorHuman.combination} className="mt-6" />
          </Reveal>
        </div>
      </Section>

      <Section id="kolektif-zeka" tone="dark">
        <SectionHead eyebrow={collective.short} title={collective.name} lead={tagline.collective} />
        <div className="grid gap-px border border-line bg-line md:grid-cols-2">
          <div className="bg-surface p-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-ink-2">Bileşenler</p>
            <ul className="mt-5 space-y-2 font-display text-xl">
              {collective.inputs.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="bg-surface p-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-ink-2">Çıktılar</p>
            <ul className="mt-5 space-y-2 font-display text-xl">
              {collective.outputs.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
        <Prose paragraphs={collective.text} className="mt-12 max-w-3xl text-lg" />
        <p className="mt-6 max-w-3xl text-sm text-ink-2">
          Bu model geliştirme aşamasındadır; tamamlanmış veya bilimsel olarak doğrulanmış bir model olarak sunulmamaktadır.
        </p>
      </Section>

      <Section id="yapay-zeka" tone="light">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Human &amp; Artificial Intelligence</Eyebrow>
              <H2>İnsan ve yapay zekâ</H2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <Prose paragraphs={philosophy.find((p) => p.id === "yapay-zeka")!.text} className="text-lg" />
              <div className="mt-10">
                <ButtonLink href="/manifesto" variant="stone">Manifesto</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
