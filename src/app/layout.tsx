import type { Metadata } from "next";
import { Cinzel, GFS_Neohellenic, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import "./buttons.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// GFS Neohellenic Türkçe Ş/ş/Ğ/ğ/İ harflerini içermez (kit: "gerçek font dosyasıyla kontrol et").
// Gövde metni için Türkçe kapsamı tam Source Sans 3 kullanılır; GFS Yunanca karakterler için yedek kalır.
const gfs = GFS_Neohellenic({
  variable: "--font-gfs",
  subsets: ["greek"],
  weight: ["400", "700"],
  display: "swap",
});

const body = Source_Sans_3({
  variable: "--font-body-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Phronarch — İnsan Gelişimi, Kolektif Zekâ ve İnovasyon Ekosistemi",
    template: "%s — Phronarch",
  },
  description:
    "İnsan potansiyelinin sınırlarını genişletiyoruz. Phronarch; bilgi, bilgelik, irade ve kolektif zekâyı bir araya getiren çok disiplinli bir ekosistemdir.",
  icons: { icon: "/brand/kurumsal/favicon_koyu.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${cinzel.variable} ${gfs.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-marble focus:px-4 focus:py-2 focus:text-obsidian"
        >
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
