import { useId } from "react";

/**
 * Maiandros (Yunan anahtarı) şeridi. Marka kitindeki modül: 48 × 40 birim.
 * Renk currentColor'dan gelir; yüzey tonuna göre ayarlanır.
 */
export function Maiandros({
  scale = 0.5,
  className = "",
  framed = true,
}: {
  scale?: number;
  className?: string;
  framed?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const h = 40 * scale;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`block w-full ${className}`}
      height={h}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id={id}
          width={48 * scale}
          height={h}
          patternUnits="userSpaceOnUse"
        >
          <g transform={`scale(${scale})`} fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="square" strokeLinejoin="miter">
            <path transform="translate(4 7)" d="M 0 26 H 40 V 2 H 5 V 20 H 31 V 9 H 14 V 14 H 23" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={h} fill={`url(#${id})`} />
      {framed && (
        <>
          <line x1="0" x2="100%" y1="0.5" y2="0.5" stroke="currentColor" strokeWidth="1.25" />
          <line x1="0" x2="100%" y1={h - 0.5} y2={h - 0.5} stroke="currentColor" strokeWidth="1.25" />
        </>
      )}
    </svg>
  );
}

/** Bölüm ayracı: ince, seyrek Maiandros şeridi. */
export function MaiandrosDivider({ tone }: { tone?: "dark" | "light" | "stone" }) {
  return (
    <div data-tone={tone} role="presentation">
      <div className="mx-auto w-full max-w-7xl px-6 text-ink/40">
        <Maiandros scale={0.3} />
      </div>
    </div>
  );
}

/**
 * Bölüm geçiş şeridi. Bölümün en üstüne konur; zemin ve desen rengi bölümün tonundan gelir.
 * Üstteki bölümle ton farkı varsa yumuşak gölge düşer (CSS kardeş seçicilerle, globals.css).
 */
export function Seam() {
  return (
    <div className="seam" aria-hidden="true">
      <div className="seam-shadow" />
      <div className="seam-band-wrap">
        <div className="seam-band" />
      </div>
    </div>
  );
}
