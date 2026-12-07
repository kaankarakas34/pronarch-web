import type { CSSProperties } from "react";
import { ButtonLink } from "./ui";
import { tagline } from "@/content/site";

const HEX = "/brand/desen/altigen-karo-maske.svg";
const BAND = "min-h-[calc(100svh-4rem)]";
const fade = "radial-gradient(ellipse 58% 50% at 50% 50%, #000 15%, rgba(0,0,0,.4) 50%, transparent 100%)";

function Mask({ src, tile, className = "", style }: { src: string; tile?: string; className?: string; style?: CSSProperties }) {
  const m = tile ? `url("${src}") repeat center / ${tile}` : `url("${src}") no-repeat center / contain`;
  return <div aria-hidden className={className} style={{ backgroundColor: "var(--ink)", WebkitMask: m, mask: m, ...style }} />;
}

/** Ana sayfa hero: ortada mühür amblemi, altıgen karo odağa doğru yoğunlaşır. */
export function Hero() {
  return (
    <section data-tone="dark" className={`relative isolate overflow-hidden ${BAND}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: 0.11, WebkitMaskImage: fade, maskImage: fade }}>
        <Mask src={HEX} tile="260px auto" className="absolute inset-0" />
      </div>
      <div className={`sec-body relative mx-auto flex max-w-4xl flex-col items-center justify-center px-6 py-16 text-center ${BAND}`}>
        <Mask src="/brand/logo/phi-amblem_acik.svg" className="mb-10 h-[clamp(130px,24svh,230px)] w-[clamp(130px,24svh,230px)]" />
        <p className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-ink-2">{tagline.umbrella}</p>
        <h1 className="whitespace-nowrap text-[clamp(1.15rem,5.6vw,4.6rem)]">Üstün Nitelikli İnsan Gücü</h1>
        <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-display text-lg text-ink-2 md:text-xl">
          {tagline.keywords.map((k, i) => (
            <span key={k} className="flex items-center gap-6">
              {k}
              {i < tagline.keywords.length - 1 && <span aria-hidden className="hidden h-1.5 w-1.5 rotate-45 bg-pella sm:block" />}
            </span>
          ))}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <ButtonLink href="/bizden-biri-ol" variant="seal">Bizden Biri Ol</ButtonLink>
          <ButtonLink href="/felsefe" variant="text">Felsefemizi keşfedin</ButtonLink>
        </div>
      </div>
    </section>
  );
}
