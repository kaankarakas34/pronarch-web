import Link from "next/link";
import { Eyebrow, H2, Reveal } from "./ui";
import { branches, groups, pillars, principles, visionNote, type Branch } from "@/content/site";

/** Altı sütun: altı eşit Dor sütunu, hiçbiri tek başına bütünü temsil etmez. */
const PILLAR_FILES = [
  "01-basiretli-cesaret",
  "02-pratik-bilgelik",
  "03-kurucu-irade",
  "04-buyuk-ruhluluk",
  "05-vizyoner-kararlilik",
  "06-stratejik-sezgi",
];

/** Altı sütun illüstrasyonları: SVG maskesiyle bölümün --ink rengine boyanır. */
export function SixPillars() {
  return (
    <ol className="grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-8">
      {pillars.map((p, i) => (
        <li key={p.no}>
          <Reveal delay={i * 0.06}>
            <div className="text-center">
              <div className="mb-6 flex w-full justify-center">
                <span
                  aria-hidden="true"
                  className="pillar-art block w-full max-w-[170px]"
                  style={{ ["--pillar" as string]: `url("/brand/sutunlar/${PILLAR_FILES[i]}.svg")` }}
                />
              </div>
              <div>
                <p className="font-display text-lg text-ink-2">{p.no}</p>
                <h3 className="mt-1 text-xl">{p.title}</h3>
                <p className="mt-3 text-[0.97rem] text-ink-2">{p.text}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function BranchCard({ b }: { b: Branch }) {
  return (
    <Link
      href={`/ekosistem/${b.slug}`}
      className="group flex h-full flex-col border border-line p-6 transition-colors hover:border-pella hover:bg-tint"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-2">{b.en}</p>
      <h3 className="mt-3 text-2xl">{b.name}</h3>
      <p className="mt-3 flex-1 text-[0.97rem] text-ink-2">{b.area}</p>
      <p className="mt-6 flex items-center justify-between text-sm font-bold">
        <span>{b.vision ? "Uzun vadeli vizyon" : "Faaliyet kolu"}</span>
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </p>
    </Link>
  );
}

/** Faaliyet kolları: "bugün" ve "uzun vadeli vizyon" olarak ayrılır. */
/** Grup başlığının altındaki boş sütuna oturan, belli belirsiz küçük motif. */
const GROUP_ART: Record<string, { name: string; px: string; o: number; tile?: string }> = {
  scientia: { name: "karo-meander-maske", px: "center", o: 0.2, tile: "88px auto" },
  creatio: { name: "karo-tesera-maske", px: "center", o: 0.3, tile: "240px auto" },
  communitas: { name: "altigen-karo-maske", px: "center", o: 0.16, tile: "230px auto" },
};

function GroupArt({ group }: { group: string }) {
  const a = GROUP_ART[group];
  if (!a) return null;
  return (
    <div
      aria-hidden="true"
      className="grp-art hidden lg:block"
      style={{
        ["--art" as string]: a.tile ? `url("/brand/desen/${a.name}.svg")` : `url("/brand/sections/${a.name}.svg")`,
        ["--px" as string]: a.px,
        ["--o" as string]: a.o,
        ...(a.tile ? { ["--rep" as string]: "repeat", ["--sz" as string]: a.tile } : {}),
      }}
    />
  );
}

export type BranchPart = "scientia" | "creatio" | "communitas" | "vizyon";

/** only verilirse yalnız o grup çizilir (ana sayfada her grup ayrı ekrandır). */
export function BranchGrid({ only }: { only?: BranchPart } = {}) {
  const active = (["scientia", "creatio", "communitas"] as const).map((g) => ({
    key: g,
    ...groups[g],
    items: branches.filter((b) => b.group === g),
  })).filter((g) => !only || g.key === only);
  const vision = branches.filter((b) => b.group === "vizyon");
  return (
    <div className="space-y-16">
      {active.map((g) => (
        <div key={g.key} className="grid gap-8 lg:grid-cols-12">
          <div className="relative lg:col-span-3">
            <p className="font-display text-2xl">{g.title}</p>
            <p className="mt-1 text-ink-2">{g.sub}</p>
            <GroupArt group={g.key} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-9">
            {g.items.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.05}>
                <BranchCard b={b} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}
      {(!only || only === "vizyon") && (
      <div className={`grid gap-8 lg:grid-cols-12 ${only ? "" : "border-t border-line pt-16"}`}>
        <div className="lg:col-span-3">
          <p className="font-display text-2xl">{groups.vizyon.title}</p>
          <p className="mt-1 text-ink-2">{groups.vizyon.sub}</p>
        </div>
        <div className="lg:col-span-9">
          <p className="mb-6 max-w-2xl text-ink-2">{visionNote}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {vision.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.05}>
                <BranchCard b={b} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}

export function PrincipleList({ items = principles, cols = 2 }: { items?: typeof principles; cols?: 1 | 2 }) {
  return (
    <ol className={`grid gap-x-12 ${cols === 2 ? "md:grid-cols-2" : ""}`}>
      {items.map((p) => (
        <li key={p.no} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-6">
          <span className="font-display text-2xl text-ink-2">{p.no}</span>
          <div>
            <h3 className="text-lg">{p.title}</h3>
            <p className="mt-1.5 text-[0.97rem] text-ink-2">{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SectionHead({
  eyebrow,
  no,
  title,
  lead,
}: {
  eyebrow: string;
  no?: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-14 max-w-3xl">
      <Reveal>
        <Eyebrow no={no}>{eyebrow}</Eyebrow>
        <H2>{title}</H2>
        {lead && <p className="mt-6 text-lg text-ink-2">{lead}</p>}
      </Reveal>
    </div>
  );
}
