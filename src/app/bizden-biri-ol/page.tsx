import type { Metadata } from "next";
import { ButtonLink, Eyebrow, H2, PageHero, Prose, Reveal, Section } from "@/components/site/ui";
import { SectionHead } from "@/components/site/sections";
import { membership } from "@/content/site";

export const metadata: Metadata = { title: "Bizden Biri Olmak" };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Fellowship"
        title="Bizden biri olmak"
        lead={membership.intro[0]}
      />

      <Section id="metin" tone="light">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <blockquote className="space-y-6 border-l-2 border-pella pl-8 text-xl leading-relaxed">
              {membership.quote.map((p, i) => (
                <p key={i} className={i === 0 || i === membership.quote.length - 1 ? "font-display text-2xl leading-snug" : ""}>{p}</p>
              ))}
            </blockquote>
          </Reveal>
        </div>
      </Section>

      <Section id="ilkeler" tone="dark">
        <SectionHead eyebrow="Temel üyelik prensipleri" title="Bizden biri olmak için ne gerekir?" />
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {membership.principles.map((p, i) => (
            <li key={p.title} className="bg-surface p-7">
              <Reveal delay={(i % 2) * 0.05}>
                <p className="font-display text-xl text-ink-2">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl">{p.title}</h3>
                <p className="mt-2 text-[0.97rem] text-ink-2">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="yolculuk" tone="light">
        <SectionHead
          eyebrow="Gelişim yolculuğu"
          title="Yedi gelişim seviyesi."
          lead="Önerilen model: seviyeler bir yönetim hiyerarşisi değil, insanın gelişim yolculuğunu temsil eder."
        />
        <ol>
          {membership.levels.map((l) => (
            <Reveal key={l.no}>
              <li className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-line py-6 md:grid-cols-[4rem_14rem_1fr]">
                <span className="font-display text-2xl text-ink-2">{l.no}</span>
                <h3 className="text-2xl">{l.name}</h3>
                <p className="col-start-2 text-ink-2 md:col-start-auto">{l.meaning}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Prose paragraphs={membership.levelsNote} className="mt-10 max-w-3xl border-l-2 border-pella pl-5" />
        <p className="mt-6 max-w-3xl text-sm text-ink-2">
          Seviye kazanma koşulları ve değerlendirme sistemleri daha sonra kurumsal standartlara bağlanacaktır.
        </p>
      </Section>

      <Section id="basvuru" tone="dark" art={{ name: "zeytin/12-section-sag-zeytin", side: "right", v: "bottom", opacity: 0.2 }}>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Başvuru</Eyebrow>
            <H2>Birbirinin potansiyelini genişleten insanların ortak çalışma alanı.</H2>
            <p className="mt-6 max-w-xl text-ink-2">Başvuru süreci ve üyelik hakları ile sorumlulukları belgesi yayına hazırlanıyor.</p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <ButtonLink href="/iletisim" variant="seal">İlgi bildirin</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
