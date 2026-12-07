import Link from "next/link";
import { ButtonLink, Eyebrow, H2, Prose, Reveal, Section } from "@/components/site/ui";
import { Hero } from "@/components/site/hero";
import { ScrollSnap } from "@/components/site/scroll-snap";
import { BranchGrid, PrincipleList, SectionHead, SixPillars } from "@/components/site/sections";
import {
  centerStatement,
  civilizationNote,
  collective,
  concepts,
  conceptsNote,
  layers,
  manifesto,
  membership,
  principles,
  purposes,
  superiorHuman,
  tagline,
  whatIs,
} from "@/content/site";

export default function Home() {
  return (
    <>
      <ScrollSnap />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Phronarch nedir? */}
      <Section id="nedir" seam art={{ name: "02-alti-yaprakli-rozet", side: "left", v: "bottom", opacity: 0.14 }} tone="light">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow no="01">Phronarch nedir?</Eyebrow>
              <h2 className="text-[clamp(1.5rem,2.5vw,2.1rem)] leading-snug">{centerStatement}</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <Prose paragraphs={whatIs} className="text-lg" />
              <div className="mt-10">
                <ButtonLink href="/phronarch" variant="maiandros">Daha fazlası</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 3. Neden varız? */}
      <Section id="neden" art={{ name: "05-knossos-labirent-sol", side: "right", flip: true, v: "top", compact: true, x: 9, opacity: 0.18 }} tone="dark">
        <SectionHead
          eyebrow="Neden varız?"
          no="02"
          title="Phronarch beş katmanda anlaşılır."
          lead="Faaliyet kolları yıllar içinde değişebilir. Felsefe, insan anlayışı ve temel prensipler kurumun kalıcı omurgasıdır."
        />
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {layers.map((l, i) => (
            <li key={l.no} className="bg-surface p-7">
              <Reveal delay={i * 0.06}>
                <p className="font-display text-3xl text-ink-2">{l.no}</p>
                <h3 className="mt-6 text-xl">{l.title}</h3>
                <p className="mt-3 text-[0.97rem] text-ink-2">{l.q}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. Üstün nitelikli insan gücü */}
      <Section id="ustun-insan" art={{ name: "03-phi-mozaik-muhur", side: "left", v: "bottom", x: 12, opacity: 0.18 }} tone="light">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow no="03">{superiorHuman.titleEn}</Eyebrow>
              <H2>{superiorHuman.title}</H2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <p className="font-display text-2xl leading-snug">{superiorHuman.lead}</p>
              <Prose paragraphs={superiorHuman.body} className="mt-8 text-lg" />
              <div className="mt-10">
                <ButtonLink href="/felsefe#ustun-insan" variant="maiandros">İnsan modelimiz</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 5. Altı sütun */}
      <Section id="alti-sutun" art={{ name: "04-alti-sutun-akademi-sag", side: "right", v: "top", compact: true, opacity: 0.2 }} tone="light" pad="pb-24 pt-16 md:pb-32 md:pt-20">
        <SectionHead
          eyebrow="The Six Pillars"
          no="04"
          title="Altı sütun, tek bütün."
          lead="Altı nitelik aynı yapının eşit derecede gerekli dayanaklarıdır; hiçbiri tek başına bütünü temsil etmez."
        />
        <SixPillars />
      </Section>

      {/* 6. Bireysel zekâdan kolektif zekâya */}
      <Section id="kolektif-zeka" art={{ name: "06-delos-geometrik-kupler-sag", side: "right", v: "top", opacity: 0.16, m: { cover: true } }} tone="dark">
        <SectionHead
          eyebrow={collective.short}
          no="05"
          title={tagline.collective}
          lead={tagline.collectiveEn}
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-ink-2">Bileşenler</p>
            <ul className="grid grid-cols-2 gap-px border border-line bg-line">
              {collective.inputs.map((x) => (
                <li key={x} className="bg-surface px-5 py-4 text-center font-display text-lg">{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/desen/maiandros-altigen-modul_acik.svg" alt="" aria-hidden="true" width={208} height={184} className="h-auto w-40 md:w-52" />
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-ink-2">Çıktılar</p>
            <ul className="grid grid-cols-2 gap-px border border-line bg-line">
              {collective.outputs.map((x) => (
                <li key={x} className="bg-surface px-5 py-4 text-center font-display text-lg">{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal>
          <p className="mt-14 max-w-3xl text-lg text-ink-2">{collective.text[0]}</p>
          <div className="mt-8">
            <ButtonLink href="/felsefe#kolektif-zeka" variant="mosaic">Kolektif zekâ modeli</ButtonLink>
          </div>
        </Reveal>
      </Section>

      {/* 7. Ekosistem */}
      <Section id="ekosistem" seam tone="light">
        <SectionHead
          eyebrow="Ekosistem"
          no="06"
          title="Phronarch'ın faaliyet kolları."
          lead="Eğitim, araştırma, girişimcilik, teknoloji, medya ve topluluk; hepsi aynı insan anlayışından beslenir."
        />
        <BranchGrid only="scientia" />
      </Section>
      {(["creatio", "communitas", "vizyon"] as const).map((part) => (
        <Section key={part} id={`ekosistem-${part}`} tone="light" seam={false}>
          <BranchGrid only={part} />
        </Section>
      ))}

      {/* 8. Kültür */}
      <Section id="kultur" art={{ name: "11-attika-amfora-merkez", side: "center", v: "center", opacity: 0.09 }} tone="dark">
        <SectionHead
          eyebrow="Our Culture"
          no="07"
          title="İnşa ettiğimiz kültür."
          lead="Eğitim platformu veya girişim stüdyosu kurmak mümkün; belirli bir insan kültürünü oluşturmak ve korumak çok daha zordur."
        />
        <PrincipleList items={principles.slice(0, 6)} />
        <Reveal>
          <div className="mt-12">
            <ButtonLink href="/kultur" variant="stone">20 temel prensibin tamamı</ButtonLink>
          </div>
        </Reveal>
      </Section>

      {/* 9. Araştırmalar ve çalışmalar */}
      <Section id="calismalar" art={{ name: "08-maiandros-kose-sol", side: "right", flip: true, v: "top", opacity: 0.18 }} tone="light">
        <SectionHead
          eyebrow="Our Work"
          no="08"
          title="Araştırmalarımız ve çalışmalarımız."
          lead="Phronarch'a ait kavramlar, modeller ve metodolojiler zaman içinde makalelere, kitaplara ve eğitim programlarına dönüşür."
        />
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {concepts.slice(0, 6).map((c, i) => (
            <li key={c.name} className="bg-surface p-6">
              <Reveal delay={i * 0.04}>
                <h3 className="text-lg">{c.name}</h3>
                <p className="mt-2 text-[0.97rem] text-ink-2">{c.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm text-ink-2">{conceptsNote}</p>
        <div className="mt-8">
          <ButtonLink href="/yayinlar#kavramlar" variant="text">Kavram kütüphanesi</ButtonLink>
        </div>
      </Section>

      {/* 10. Medeniyet vizyonu */}
      <Section id="medeniyet" art={{ name: "02-alti-yaprakli-rozet", side: "center", v: "center", opacity: 0.14 }} tone="dark">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow no="09">Our Vision</Eyebrow>
              <H2>{tagline.civilization}</H2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="text-lg text-ink-2">{purposes[6].text}</p>
              <p className="mt-6 text-lg text-ink-2">{civilizationNote}</p>
              <div className="mt-10">
                <ButtonLink href="/phronarch#amaclar" variant="maiandros">Amaçlarımız</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 11. Manifesto */}
      <Section id="manifesto" art={{ name: "zeytin/03-acik-zeytin-celengi", side: "center", v: "center", opacity: 0.16 }} tone="stone">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow>Manifesto</Eyebrow>
            <blockquote className="space-y-4 font-display text-[clamp(1.6rem,3.4vw,2.5rem)] leading-snug">
              {manifesto.excerpt.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </blockquote>
            <div className="mt-12 flex justify-center">
              <ButtonLink href="/manifesto" variant="stone">Manifestonun tamamını oku</ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 12. İnsanlarımız ve kurucularımız */}
      <Section id="insanlar" art={{ name: "12-parcalanan-mozaik-alt-sag", side: "right", v: "bottom", big: true, opacity: 0.2 }} tone="light">
        <SectionHead
          eyebrow="People"
          no="10"
          title="İnsanlarımız ve kurucularımız."
          lead="Kurucu ve ekip tanıtımları yayına hazırlanıyor."
        />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
          {["Kurucular", "Araştırmacılar ve uzmanlar", "Mentorlar"].map((t) => (
            <div key={t} className="bg-surface p-8">
              <p className="font-display text-xl">{t}</p>
              <p className="mt-3 text-sm text-ink-2">Yakında</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 13. Bizden biri olmak */}
      <Section id="bizden-biri" art={{ name: "01-hexagonal-maiandros-sag", side: "left", flip: true, v: "bottom", opacity: 0.16 }} tone="dark">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow no="11">Fellowship</Eyebrow>
              <H2>Bizden biri olmak.</H2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <Prose paragraphs={membership.quote} className="text-lg" />
              <div className="mt-10">
                <ButtonLink href="/bizden-biri-ol" variant="seal">Bizden Biri Ol</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 14. Kurumsal iş birlikleri */}
      <Section id="is-birlikleri" art={{ name: "04-alti-sutun-akademi-sag", side: "right", v: "center", opacity: 0.12 }} tone="light">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow no="12">Partnerships</Eyebrow>
              <H2>Kurumsal iş birlikleri.</H2>
              <p className="mt-6 max-w-xl text-lg text-ink-2">
                Eğitim, araştırma, girişim ve teknoloji alanlarında ortak çalışma kurmak isteyen kurumlarla tanışmak isteriz.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <ButtonLink href="/iletisim" variant="stone">İletişime geçin</ButtonLink>
          </div>
        </div>
      </Section>

      {/* 15. Yayınlar ve güncel çalışmalar */}
      <Section id="yayinlar" art={{ name: "02-alti-yaprakli-rozet", side: "right", v: "top", compact: true, opacity: 0.16 }} tone="dark">
        <SectionHead
          eyebrow="Publications"
          no="13"
          title="Yayınlar ve güncel çalışmalar."
          lead="Phronarch'ın ürettiği bilginin toplumla buluştuğu alan."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { name: "Logos", en: "Media & Publishing", text: "Kitaplar, makaleler, podcastler, belgeseller ve özgün düşünce eserleri.", href: "/ekosistem/logos" },
            { name: "Episteme", en: "Knowledge Library", text: "Phronarch'ın kurumsal hafızası: makaleler, kaynaklar ve bilgi haritaları.", href: "/ekosistem/episteme" },
          ].map((x) => (
            <Link key={x.name} href={x.href} className="group border border-line p-8 transition-colors hover:border-pella hover:bg-tint">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-2">{x.en}</p>
              <h3 className="mt-3 text-3xl">{x.name}</h3>
              <p className="mt-4 text-ink-2">{x.text}</p>
              <p className="mt-6 text-sm font-bold">
                İçerikler hazırlanıyor <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
