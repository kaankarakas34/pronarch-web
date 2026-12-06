import type { Metadata } from "next";
import { ButtonLink, Eyebrow, H2, PageHero, Prose, Reveal, Section } from "@/components/site/ui";
import { SectionHead } from "@/components/site/sections";
import { centerStatement, civilizationNote, layers, purposes, tagline, whatIs } from "@/content/site";

export const metadata: Metadata = { title: "Phronarch Nedir?" };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Phronarch"
        title="Phronarch nedir?"
        lead={centerStatement}
      />

      <Section id="nedir" tone="light">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Kurumsal tanım</Eyebrow>
              <H2>{tagline.umbrella}</H2>
              <p className="mt-4 text-ink-2">{tagline.umbrellaEn}</p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <Prose paragraphs={whatIs} className="text-lg" />
              <p className="mt-8 text-ink-2">
                Bu tanımın altında akademi de bulunabilir, yatırım şirketi de, araştırma merkezi de, teknoloji laboratuvarı da. Phronarch&apos;ın gelecekte genişlemesini sınırlamaz.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section id="katmanlar" tone="dark">
        <SectionHead
          eyebrow="Beş katman"
          title="Phronarch'ı anlamanın beş katmanı."
          lead="Felsefe kurumun neden var olduğunu, kültür insanların nasıl birlikte hareket ettiğini, faaliyet kolları ise bu insanların neler ürettiğini anlatır."
        />
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {layers.map((l) => (
            <li key={l.no} className="bg-surface p-7">
              <p className="font-display text-3xl text-ink-2">{l.no}</p>
              <h3 className="mt-6 text-xl">{l.title}</h3>
              <p className="mt-3 text-[0.97rem] text-ink-2">{l.q}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="amaclar" tone="light">
        <SectionHead
          eyebrow="Our Purpose"
          title="Amaçlarımız."
          lead="Kurumsal amaçlar, ticari faaliyetlerin amaçlarından ayrıdır. Phronarch'ı yalnızca girişim sayıları üzerinden tanımlamıyoruz."
        />
        <dl>
          {purposes.slice(0, 6).map((p, i) => (
            <Reveal key={p.id}>
              <div className="grid gap-4 border-t border-line py-8 md:grid-cols-12">
                <dt className="font-display text-2xl md:col-span-4">
                  <span className="mr-3 text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                  {p.title}
                </dt>
                <dd className="text-lg text-ink-2 md:col-span-7 md:col-start-6">{p.text}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section id="medeniyet" tone="dark">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>{purposes[6].title}</Eyebrow>
              <H2>{tagline.civilization}</H2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="text-lg text-ink-2">{purposes[6].text}</p>
              <p className="mt-6 text-lg text-ink-2">{civilizationNote}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href="/manifesto" variant="stone">Manifesto</ButtonLink>
                <ButtonLink href="/ekosistem" variant="maiandros">Ekosistem</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
