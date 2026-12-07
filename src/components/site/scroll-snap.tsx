"use client";

import { useEffect } from "react";

const MIN_ZOOM = 0.62;

/**
 * Ana sayfada bölüm bölüm kaydırma. Hizalama CSS scroll-snap ile yapılır (globals.css);
 * burada header yüksekliği ölçülür ve masaüstünde ekrandan uzun bölümlerin içeriği sığacak kadar küçültülür.
 * Mobilde içerik küçültülmez: uzun bölüm kendi içinde kaydırılır.
 */
export function ScrollSnap() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("snap-home");

    const fit = () => {
      const header = document.querySelector("body > header") as HTMLElement | null;
      // mobil menü açıkken ölçüm yapılmaz; header yüksekliği sabit kalır
      const hdr = header?.offsetHeight ?? 0;
      root.style.setProperty("--hdr", `${hdr}px`);
      const avail = window.innerHeight - hdr;
      const desktop = window.matchMedia("(min-width: 1024px)").matches;

      document.querySelectorAll<HTMLElement>("main > section").forEach((section) => {
        const body = section.querySelector<HTMLElement>(":scope > .sec-body");
        if (!body) return;
        body.style.zoom = "";
        if (!desktop) return;
        const rest = () => section.querySelector<HTMLElement>(":scope > .seam")?.offsetHeight ?? 0;
        let zoom = 1;
        // küçültme metni yeniden akıttığı için birkaç adımda yaklaşılır
        for (let i = 0; i < 4; i++) {
          const used = body.getBoundingClientRect().height + rest();
          if (used <= avail + 1) break;
          zoom = Math.max(MIN_ZOOM, zoom * ((avail - rest()) / (used - rest())));
          body.style.zoom = String(zoom);
          if (zoom === MIN_ZOOM) break;
        }
      });
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    schedule();
    document.fonts.ready.then(schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      root.classList.remove("snap-home");
      root.style.removeProperty("--hdr");
      document.querySelectorAll<HTMLElement>("main > section > .sec-body").forEach((b) => (b.style.zoom = ""));
    };
  }, []);

  return null;
}
