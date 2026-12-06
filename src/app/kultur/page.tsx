import type { Metadata } from "next";
import { PageHero, Reveal, Section } from "@/components/site/ui";
import { PrincipleList, SectionHead } from "@/components/site/sections";
import { practices, principles, selectivityNote, standAgainst } from "@/content/site";

export const metadata: Metadata = { title: "Kültürümüz ve İlkelerimiz" };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our Culture"
        title="Kültürümüz ve ilkelerimiz"
        lead="Phronarch'ı diğer organizasyonlardan ayıran şey faaliyetlerinden çok kültürüdür. Faaliyetler değişebilir; kültür kurumun kalıcı omurgasıdır."
      />

      <Section id="ilkeler" tone="light">
        <SectionHead eyebrow="Our Principles" title="Phronarch'ın 20 temel prensibi." />
        <PrincipleList items={principles} />
      </Section>

      <Section id="karsi-duruslar" tone="dark">
        <SectionHead
          eyebrow="What We Stand Against"
          title="Kaçınmamız gereken kültürel hastalıklar."
        />
        <ul className="grid gap-x-12 md:grid-cols-2">
          {standAgainst.map((x, i) => (
            <li key={i} className="flex gap-4 border-t border-line py-4">
              <span aria-hidden="true" className="mt-[0.8em] h-px w-5 shrink-0 bg-pella" />
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-3xl border-l-2 border-pella pl-5 text-lg text-ink-2">{selectivityNote}</p>
      </Section>

      <Section id="uygulamalar" tone="light">
        <SectionHead
          eyebrow="Çalışma ve üretim kültürü"
          title="Değerlerin günlük yaşamdaki karşılığı."
          lead="Kültür yalnızca sitede yazan güzel cümlelerden ibaret kalmaz; insanların katıldığı, tecrübe ettiği ve davranışlarına yansıttığı bir sisteme dönüşür."
        />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((p, i) => (
            <div key={p.title} className="bg-surface p-7">
              <Reveal delay={(i % 3) * 0.05}>
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-2 text-[0.97rem] text-ink-2">{p.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
