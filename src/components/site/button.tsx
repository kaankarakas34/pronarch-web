import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant = "manuscript" | "stone" | "maiandros" | "seal" | "mosaic" | "text";

/**
 * Manuscript buton sistemi (public/brand/butonlar + buttons.css).
 * seal: başvuru / üyelik / katılım (bölüm başına en fazla bir tane)
 * manuscript: ana tanıtım CTA'sı · stone: ikincil yönlendirme (Maiandros köşeleri)
 * maiandros: felsefe / program (üst-alt anahtar şeridi) · mosaic: programlar · text: devamını oku
 */
export function ButtonLink({
  href,
  children,
  variant = "manuscript",
  size,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "compact" | "large";
  className?: string;
}) {
  const cls = `phr-btn phr-btn--${variant}${size ? ` phr-btn--${size}` : ""} ${className}`.trim();
  return (
    <Link href={href} className={cls}>
      {variant === "seal" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="phr-seal" src="/brand/butonlar/assets/muhur-phi.svg" alt="" aria-hidden="true" width={72} height={72} />
      )}
      {variant === "stone" &&
        (["tl", "tr", "br", "bl"] as const).map((c) => (
          <span key={c} className={`phr-corner phr-corner--${c}`} aria-hidden="true" />
        ))}
      <span className="phr-btn__label">{children}</span>
      {variant !== "text" && <span className="phr-icon phr-icon--arrow" aria-hidden="true" />}
    </Link>
  );
}
