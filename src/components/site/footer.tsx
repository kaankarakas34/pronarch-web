import Link from "next/link";
import { Seam } from "./maiandros";
import { nav, tagline } from "@/content/site";

function OliveBand({ src, className = "" }: { src: string; className?: string }) {
  const m = `url("${src}") no-repeat center / contain`;
  return <div aria-hidden="true" className={className} style={{ backgroundColor: "var(--ink)", WebkitMask: m, mask: m }} />;
}

export function Footer() {
  return (
    <footer data-tone="dark" className="relative overflow-x-clip">
      <div aria-hidden="true" className="hex-field-soft absolute inset-0 -z-[1]" />
      <Seam />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 pb-14 pt-6 md:grid-cols-12">
          <div className="flex flex-col items-center text-center md:col-span-4 md:block md:text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo/dikey-logo_acik.svg" alt="Phronarch" width={220} height={163} className="mx-auto h-auto w-[180px] md:mx-0 md:w-[220px]" />
            <p className="mt-6 max-w-xs text-ink-2">{tagline.umbrella}</p>
            <p className="mt-2 max-w-xs text-sm text-ink-2/80">{tagline.umbrellaEn}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-center sm:grid-cols-3 md:col-span-8 md:gap-10 md:text-left">
            {nav.slice(0, 5).map((g) => (
              <div key={g.label}>
                <p className="font-display text-base tracking-wide">{g.label}</p>
                <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink-2">
                  {g.items.slice(0, 5).map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} className="transition-colors hover:text-marble">
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <p className="font-display text-base tracking-wide">Bağlantı</p>
              <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink-2">
                <li><Link href="/bizden-biri-ol" className="transition-colors hover:text-marble">Bizden Biri Ol</Link></li>
                <li><Link href="/iletisim" className="transition-colors hover:text-marble">İletişim</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="relative flex flex-col items-center gap-3 border-t border-line px-16 py-9 text-center text-sm text-ink-2 sm:flex-row sm:justify-between sm:px-20 sm:text-left">
          <OliveBand src="/brand/zeytin/01-zeytin-dali.svg" className="absolute left-0 top-1/2 h-20 w-16 -translate-y-1/2 opacity-45 sm:h-24 sm:w-20" />
          <OliveBand src="/brand/zeytin/01-zeytin-dali.svg" className="absolute right-0 top-1/2 h-20 w-16 -translate-y-1/2 -scale-x-100 opacity-45 sm:h-24 sm:w-20" />
          <p>{tagline.main}</p>
          <p>© 2026 Phronarch</p>
        </div>
      </div>
    </footer>
  );
}
