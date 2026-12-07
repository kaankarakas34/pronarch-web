import type { ReactNode } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Seam } from "./maiandros";
export { ButtonLink } from "./button";

type Tone = "dark" | "light" | "stone";

export type SectionArtProps = {
  /** public/brand/sections içindeki dosya adı (uzantısız) */
  name: string;
  side?: "left" | "right" | "center" | "gutter";
  /** metnin boş bıraktığı dikey alan */
  v?: "top" | "center" | "bottom";
  /** motifi yatay çevirir (sol köşe motifini sağa almak için) */
  flip?: boolean;
  /** bölümün üst köşesine sığan küçük kutu (başlığın yanında durur) */
  compact?: boolean;
  /** motifi bölümü kaplayacak kadar büyütür */
  big?: boolean;
  /** uzun bölümler: kesintisiz altıgen karo tüm bölümü kaplar, kenarlarda yumuşakça söner */
  fill?: boolean;
  /** fill ile: tüm kenarlara doğru elips şeklinde yumuşakça sönen arka plan */
  vignette?: boolean;
  /** yatay konum (% , kutu içinde); verilmezse yan değerinin varsayılanı */
  x?: number;
  /** 0–1, bölüm zemin kontrastına göre */
  opacity?: number;
  /** mobil yerleşim (masaüstünden bağımsız); varsayılan: alt-orta */
  m?: { v?: "top" | "center" | "bottom"; side?: "left" | "right" | "center"; hide?: boolean; cover?: boolean };
};

/** Bölüm arka plan motifi: tek renkli maske, rengi bölümün --ink değerinden gelir. */
function SectionArt({ name, side = "right", v = "center", flip = false, compact = false, big = false, fill = false, vignette = false, x, opacity = 0.16, m }: SectionArtProps) {
  const url = fill && !name.includes("/") ? `url("/brand/desen/altigen-karo-maske.svg")` : `url("/brand/${name.includes("/") ? name : `sections/${name}`}.svg")`;
  return (
    <div
      aria-hidden="true"
      className={`sec-art sec-art-${side} sec-v-${v}${flip ? " sec-art-flip" : ""}${compact ? " sec-art-compact" : ""}${big ? " sec-art-big" : ""}${fill ? " sec-art-fill" : ""}${vignette ? " sec-art-vignette" : ""}${m?.v ? ` m-v-${m.v}` : ""}${m?.side ? ` m-s-${m.side}` : ""}${m?.hide ? " m-hide" : ""}${m?.cover ? " m-cover" : ""}`}
      style={{ ["--art" as string]: url, ["--art-o" as string]: opacity, ...(fill && name.includes("/") ? { ["--fs" as string]: "380px" } : {}), ...(x !== undefined ? { ["--ax" as string]: `${x}%` } : {}) }}
    />
  );
}

export function Section({
  id,
  tone = "light",
  children,
  className = "",
  pad = "pb-24 pt-14 md:pb-32 md:pt-16",
  seam = false,
  art,
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  pad?: string;
  seam?: boolean;
  art?: SectionArtProps;
}) {
  return (
    <section id={id} data-tone={tone} className={`relative isolate overflow-x-clip ${className}`}>
      {art && <SectionArt {...art} />}
      {seam && <Seam />}
      <div className={`sec-body mx-auto max-w-7xl px-6 ${pad}`}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, no }: { children: ReactNode; no?: string }) {
  return (
    <p className="mb-6 flex items-center gap-4 text-sm font-bold uppercase tracking-[0.2em] text-ink-2">
      {no && <span className="font-display text-base font-medium tracking-normal">{no}</span>}
      <span aria-hidden="true" className="h-px w-10 bg-pella" />
      <span>{children}</span>
    </p>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[clamp(2rem,4.2vw,3.25rem)] ${className}`}>{children}</h2>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <BlurFade inView direction="up" delay={delay} offset={14} blur="4px" duration={0.6} className={className}>
      {children}
    </BlurFade>
  );
}

export function Prose({ paragraphs, className = "" }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={`space-y-5 text-ink-2 ${className}`}>
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section data-tone="dark" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hex-field-soft absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-[clamp(2.4rem,6vw,4.5rem)]">{title}</h1>
        {lead && <p className="mt-8 max-w-2xl text-lg text-ink-2 md:text-xl">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** Dor sütunu: marka kitindeki sütun varlığı. */
export function Column({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  // _acik açık renkli çizim (koyu zeminde), _koyu koyu renkli çizim (açık zeminde)
  const src = tone === "dark" ? "/brand/desen/dor-sutun_acik.svg" : "/brand/desen/dor-sutun_koyu.svg";
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" aria-hidden="true" width={100} height={600} className={className} />;
}
