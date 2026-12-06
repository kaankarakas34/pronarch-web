"use client";

/**
 * Hero amblemi: altıgenin altı kenarı sırayla çizilir, ardından Phi ortadan açılır.
 * İlerleme sayfa kaydırmasına bağlıdır (scroll-scrub) ve yaylı yumuşatma ile yavaşlatılır.
 * Geometri, marka paketindeki phi-amblem_acik.svg dosyasının parçalarından üretilmiştir.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";

const SEGMENTS: { d: string; sx: number; sy: number; ang: number }[] = [{"d": "M281,0 L279,2 L274,4 L267,9 L241,23 L234,28 L227,31 L220,36 L196,49 L189,54 L184,56 L177,61 L172,63 L165,68 L160,70 L158,72 L148,77 L124,92 L105,102 L93,110 L86,113 L69,124 L64,126 L52,134 L40,140 L38,142 L28,147 L26,149 L5,161 L45,182 L64,170 L71,167 L95,152 L102,149 L126,134 L131,132 L136,128 L141,126 L143,124 L162,114 L169,109 L188,99 L207,87 L228,76 L240,68 L247,65 L249,63 L268,53 L280,45 L280,33 L281,32 Z", "sx": 281.0, "sy": 0.0, "ang": 146.6}, {"d": "M306,1 L307,46 L324,55 L326,57 L329,58 L341,66 L346,68 L348,70 L353,72 L355,74 L360,76 L362,78 L367,80 L369,82 L374,84 L393,96 L412,106 L424,114 L431,117 L433,119 L448,127 L467,139 L472,141 L479,146 L484,148 L486,150 L491,152 L493,154 L498,156 L505,161 L512,164 L514,166 L519,168 L521,170 L533,176 L542,182 L583,161 L571,155 L569,153 L545,140 L543,138 L538,136 L526,128 L502,115 L490,107 L478,101 L473,97 L461,91 L459,89 L442,80 L435,75 L423,69 L416,64 L399,55 L387,47 L382,45 L380,43 L358,31 L339,19 L334,17 L327,12 Z", "sx": 306.0, "sy": 1.0, "ang": 33.16}, {"d": "M587,186 L576,193 L571,195 L569,197 L555,204 L553,206 L546,209 L546,472 L588,495 L588,186 Z", "sx": 567.0, "sy": 186.0, "ang": 90.0}, {"d": "M0,186 L0,495 L17,486 L19,484 L26,481 L35,475 L42,472 L42,210 Z", "sx": 21.0, "sy": 186.0, "ang": 90.0}, {"d": "M579,519 L550,504 L548,502 L540,498 L537,498 L526,505 L521,507 L519,509 L514,511 L512,513 L507,515 L505,517 L500,519 L498,521 L493,523 L491,525 L486,527 L479,532 L474,534 L467,539 L460,542 L458,544 L432,558 L425,563 L418,566 L416,568 L411,570 L409,572 L376,590 L357,602 L352,604 L338,613 L333,615 L331,617 L307,630 L305,676 L316,669 L323,666 L328,662 L335,659 L337,657 L363,643 L370,638 L377,635 L398,622 L419,611 L431,603 L438,600 L459,587 L464,585 L466,583 L471,581 L487,571 L494,568 L501,563 L508,560 L515,555 L520,553 L522,551 L527,549 L529,547 L534,545 L536,543 L541,541 L543,539 L548,537 L550,535 L557,532 L559,530 L564,528 L566,526 Z", "sx": 579.0, "sy": 498.0, "ang": 146.99}, {"d": "M8,519 L18,524 L25,529 L32,532 L46,541 L60,548 L62,550 L67,552 L74,557 L88,564 L95,569 L109,576 L123,585 L132,589 L144,597 L149,599 L151,601 L156,603 L158,605 L191,623 L198,628 L203,630 L205,632 L210,634 L212,636 L217,638 L233,648 L247,655 L254,660 L261,663 L268,668 L275,671 L282,676 L281,632 L280,630 L272,626 L265,621 L260,619 L258,617 L253,615 L251,613 L246,611 L244,609 L239,607 L237,605 L232,603 L213,591 L206,588 L199,583 L192,580 L185,575 L178,572 L171,567 L164,564 L162,562 L157,560 L155,558 L150,556 L148,554 L143,552 L141,550 L136,548 L134,546 L129,544 L115,535 L108,532 L103,528 L96,525 L89,520 L84,518 L82,516 L77,514 L75,512 L70,510 L68,508 L63,506 L61,504 L50,498 L47,498 L43,501 Z", "sx": 8.0, "sy": 498.0, "ang": 33.01}];
const PHI_D = "M227,133 L227,138 L226,139 L227,140 L242,143 L252,148 L259,154 L266,166 L267,172 L268,173 L269,183 L264,185 L252,185 L251,186 L244,186 L243,187 L237,187 L236,188 L226,189 L221,191 L213,192 L198,197 L195,199 L190,200 L173,208 L171,210 L158,217 L146,226 L133,238 L123,250 L112,267 L104,284 L100,296 L100,299 L98,303 L97,313 L96,314 L96,321 L95,322 L95,344 L96,345 L96,352 L97,353 L97,357 L98,358 L100,369 L104,381 L114,401 L121,412 L131,425 L145,439 L160,451 L174,460 L190,468 L192,468 L197,471 L199,471 L202,473 L214,477 L217,477 L218,478 L221,478 L230,481 L234,481 L235,482 L246,483 L247,484 L266,485 L269,487 L268,503 L264,515 L262,517 L261,520 L256,526 L248,532 L236,537 L228,538 L227,539 L227,545 L361,545 L361,538 L352,537 L340,532 L333,527 L327,520 L322,510 L322,507 L320,502 L319,487 L320,486 L325,486 L326,485 L336,485 L337,484 L344,484 L345,483 L357,482 L358,481 L366,480 L374,477 L377,477 L389,473 L392,471 L394,471 L401,467 L405,466 L407,464 L414,461 L416,459 L427,453 L439,444 L453,431 L464,418 L474,403 L484,382 L487,373 L487,370 L489,366 L489,362 L491,356 L491,350 L492,349 L492,336 L493,333 L492,332 L492,317 L491,316 L491,311 L490,310 L487,295 L484,286 L482,283 L482,281 L474,265 L464,250 L442,227 L427,216 L401,202 L399,202 L386,196 L380,195 L373,192 L360,190 L359,189 L355,189 L354,188 L343,187 L342,186 L321,185 L320,184 L320,176 L321,175 L322,168 L328,156 L334,150 L344,144 L361,140 L361,133 L284,133 L283,134 L282,133 Z M320,198 L340,201 L358,207 L374,215 L383,221 L400,236 L414,254 L426,278 L428,284 L428,287 L430,291 L430,295 L431,296 L431,300 L433,306 L434,326 L435,327 L434,356 L433,357 L433,364 L432,365 L432,369 L431,370 L431,374 L430,375 L429,382 L426,391 L412,417 L405,426 L388,443 L373,454 L353,464 L341,468 L338,468 L333,470 L328,470 L327,471 L320,471 L319,470 L319,199 Z M263,198 L268,198 L269,199 L269,470 L268,471 L257,470 L256,469 L245,467 L236,463 L234,463 L229,460 L227,460 L216,454 L197,440 L180,422 L165,399 L165,397 L160,388 L160,386 L157,380 L157,377 L155,372 L155,368 L154,367 L154,363 L153,362 L153,356 L152,355 L152,318 L153,317 L153,309 L154,308 L155,299 L156,298 L158,287 L162,278 L162,276 L164,273 L164,271 L176,250 L184,240 L196,228 L214,215 L235,205 L244,202 L247,202 L252,200 L256,200 L257,199 L262,199 Z";
const CX = 294;
const CY = 339;
const STEM_HALF_W = 72; // serifli gövde yarı genişliği
const FULL_HALF_W = 203; // elipsin tam yarı genişliği
const HALF_H = 210;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const win = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

// Kenarların pencereleri: GIF sırası (sol-üst, sağ-üst, sağ, sol, sağ-alt, sol-alt)
const SEG_WINDOWS: [number, number][] = [
  [0.0, 0.14], [0.08, 0.22], [0.16, 0.3], [0.24, 0.38], [0.32, 0.46], [0.4, 0.54],
];

export function HeroScroll({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const segEls = useRef<(SVGPathElement | null)[]>([]);
  const clipRect = useRef<SVGRectElement>(null);
  const phiEl = useRef<SVGPathElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 38, damping: 22, mass: 1 });

  const apply = (raw: number) => {
    // Çizim kaydırmanın %88'inde biter; amblem bırakılmadan önce tamamlanmış hâlde bir süre durur.
    const v = clamp(raw / 0.88);
    SEGMENTS.forEach((s, i) => {
      const el = segEls.current[i];
      if (!el) return;
      const t = win(v, SEG_WINDOWS[i][0], SEG_WINDOWS[i][1]);
      el.setAttribute("opacity", t > 0.001 ? "1" : "0");
      el.setAttribute(
        "transform",
        `translate(${s.sx} ${s.sy}) rotate(${s.ang}) scale(${Math.max(t, 0.0001)} 1) rotate(${-s.ang}) translate(${-s.sx} ${-s.sy})`,
      );
    });
    const stem = win(v, 0.54, 0.68);
    const ring = win(v, 0.66, 0.86);
    const hw = STEM_HALF_W + (FULL_HALF_W - STEM_HALF_W) * ring;
    const hh = HALF_H * stem;
    const r = clipRect.current;
    if (r) {
      r.setAttribute("x", String(CX - hw));
      r.setAttribute("width", String(hw * 2));
      r.setAttribute("y", String(CY - hh));
      r.setAttribute("height", String(hh * 2));
    }
    if (phiEl.current) phiEl.current.setAttribute("opacity", stem > 0.001 ? "1" : "0");
    if (hint.current) hint.current.style.opacity = String(1 - clamp(v / 0.12));
  };

  useMotionValueEvent(p, "change", apply);
  useEffect(() => {
    apply(reduce ? 1 : p.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <section
      ref={section}
      data-tone="dark"
      className="relative"
      style={{ height: reduce ? "auto" : "320svh" }}
    >
      <div
        className={`overflow-hidden ${reduce ? "" : "sticky top-16"}`}
        style={reduce ? undefined : { height: "calc(100svh - 4rem)" }}
      >
        <div aria-hidden="true" className="hex-field absolute inset-0" />
        <div className="relative mx-auto grid h-full max-w-7xl content-center items-center gap-5 px-6 py-6 lg:grid-cols-12 lg:gap-10 lg:py-0">
          <div className="lg:col-span-7">{children}</div>
          <div className="order-first flex justify-center lg:order-none lg:col-span-5 lg:justify-end">
            <svg
              viewBox="0 0 588 676"
              role="img"
              aria-label="Phronarch altıgen Phi amblemi"
              className="h-auto w-[min(40vw,22svh)] lg:w-[min(400px,48svh)]"
              fill="#ECECE4"
            >
              <defs>
                <clipPath id="phi-reveal">
                  <rect ref={clipRect} x={CX} y={CY} width="0" height="0" />
                </clipPath>
              </defs>
              {SEGMENTS.map((s, i) => (
                <path
                  key={i}
                  ref={(el) => {
                    segEls.current[i] = el;
                  }}
                  d={s.d}
                  fillRule="evenodd"
                  opacity="0"
                />
              ))}
              <g clipPath="url(#phi-reveal)">
                <path ref={phiEl} d={PHI_D} fillRule="evenodd" opacity="0" />
              </g>
            </svg>
          </div>
        </div>
        {!reduce && (
          <div
            ref={hint}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center gap-2 lg:bottom-6 lg:gap-3 text-xs font-bold uppercase tracking-[0.28em] text-ink-2"
          >
            Kaydırın
            <span className="h-6 w-px bg-pella lg:h-10" />
          </div>
        )}
      </div>
    </section>
  );
}
