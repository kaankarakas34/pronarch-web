"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "./button";
import { nav } from "@/content/site";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M1 3.5 5 7.5 9 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const MEGA_ART = [
  "02-alti-yaprakli-rozet",
  "04-alti-sutun-akademi-sag",
  "06-delos-geometrik-kupler-sag",
  "05-knossos-labirent-sol",
  "08-maiandros-kose-sol",
];
const MEGA_FADE = "radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, rgba(0,0,0,.55) 62%, transparent 100%)";

const BAND = `url("/brand/desen/maiandros-serit_acik.svg") repeat-x center / auto 100%`;

/** Giriş: Phi mühür ikonu + yazı, tek bir kontrol. */
function Login({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/giris"
      aria-label="Giriş yap"
      className={`group inline-flex items-center gap-3 py-1 text-[0.8rem] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-stone-light ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/butonlar/assets/muhur-phi.svg"
        alt=""
        aria-hidden="true"
        className="h-10 w-10 transition-transform duration-200 group-hover:scale-105"
      />
      <span className="hidden sm:inline">Giriş Yap</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  return (
    <header
      ref={root}
      data-tone="dark"
      className="sticky top-0 z-50 border-b border-line bg-[var(--surface)]"
      onMouseLeave={() => setOpen(null)}
    >
      {/* Üst katman: logo + giriş */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="Phronarch — ana sayfa" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo/yatay-logo_acik.svg" alt="Phronarch" width={200} height={32} className="h-8 w-auto" />
        </Link>
        <div className="flex items-center gap-4">
          <Login />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-line lg:hidden"
            aria-expanded={mobile}
            aria-controls="mobil-menu"
            aria-label={mobile ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setMobile((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {mobile ? <path d="M3 3 15 15M15 3 3 15" stroke="currentColor" strokeWidth="1.5" /> : <path d="M2 5H16M2 9H16M2 13H16" stroke="currentColor" strokeWidth="1.5" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Maiandros şeridi */}
      <div aria-hidden="true" className="hidden h-2.5 w-full opacity-70 lg:block" style={{ backgroundColor: "var(--ink)", WebkitMask: BAND, mask: BAND }} />

      {/* Alt katman: menü */}
      <div className="hidden border-t border-line lg:block">
        <nav aria-label="Ana menü" className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6">
          {nav.map((g, i) => (
            <div key={g.label} onMouseEnter={() => setOpen(i)}>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`mega-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className={`relative inline-flex items-center gap-2 px-4 py-3 font-display text-[0.8rem] uppercase tracking-[0.2em] transition-colors hover:text-stone-light ${open === i ? "text-stone-light" : ""}`}
              >
                {g.label}
                <Chevron open={open === i} />
                <span aria-hidden="true" className={`absolute inset-x-4 bottom-1 h-px bg-pella transition-opacity ${open === i ? "opacity-100" : "opacity-0"}`} />
              </button>
            </div>
          ))}
        </nav>
      </div>

      {/* Masaüstü mega menü */}
      {open !== null && (
        <div id={`mega-${open}`} className="absolute inset-x-0 top-full hidden overflow-hidden border-b border-line bg-obsidian lg:block">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 -left-[14%] w-[52%] opacity-[0.28]`}
            style={{ WebkitMaskImage: MEGA_FADE, maskImage: MEGA_FADE }}
          >
            <div
              className="h-full w-full"
              style={{
                backgroundColor: "var(--ink)",
                WebkitMask: `url("/brand/sections/${MEGA_ART[open % MEGA_ART.length]}.svg") no-repeat center / cover`,
                mask: `url("/brand/sections/${MEGA_ART[open % MEGA_ART.length]}.svg") no-repeat center / cover`,
              }}
            />
          </div>
          <div className="relative mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 py-10">
            <div className="col-span-4">
              <p className="font-display text-2xl">{nav[open].label}</p>
              <p className="mt-3 max-w-xs text-stone-light">{nav[open].blurb}</p>
            </div>
            <ul className="col-span-8 grid grid-cols-2 gap-x-10 gap-y-1">
              {nav[open].items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="group flex items-center justify-between border-b border-line py-3 transition-colors hover:text-stone-light">
                    <span>{it.label}</span>
                    <span aria-hidden="true" className="translate-x-0 text-pella opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Mobil menü */}
      {mobile && (
        <div id="mobil-menu" className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-obsidian lg:hidden">
          <ul className="px-6 py-4">
            {nav.map((g, i) => (
              <li key={g.label} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={mobileOpen === i}
                  onClick={() => setMobileOpen(mobileOpen === i ? null : i)}
                  className="flex w-full items-center justify-between py-4 font-display text-xl"
                >
                  {g.label}
                  <Chevron open={mobileOpen === i} />
                </button>
                {mobileOpen === i && (
                  <ul className="pb-4">
                    {g.items.map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} className="block py-2.5 text-stone-light">{it.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="py-6">
              <ButtonLink href="/giris" variant="stone" className="w-full">Giriş Yap</ButtonLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
