import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ButtonLink, Eyebrow, PageHero, Prose, Section } from "@/components/site/ui";
import { BranchCard } from "@/components/site/sections";
import { branches, groups, visionNote } from "@/content/site";

export function generateStaticParams() {
  return branches.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ekosistem/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const b = branches.find((x) => x.slug === slug);
  return b ? { title: `${b.name} — ${b.en}`, description: b.text[0] } : {};
}

export default function Page({ params }: PageProps<"/ekosistem/[slug]">) {
  return (
    <Suspense fallback={<div data-tone="dark" className="min-h-[420px]" aria-hidden="true" />}>
      <Branch params={params} />
    </Suspense>
  );
}

async function Branch({ params }: { params: PageProps<"/ekosistem/[slug]">["params"] }) {
  const { slug } = await params;
  const b = branches.find((x) => x.slug === slug);
  if (!b) notFound();
  const related = branches.filter((x) => x.group === b.group && x.slug !== b.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={b.en} title={b.name} lead={b.area}>
        <p className="mt-6 text-sm text-ink-2">
          <Link href="/ekosistem" className="underline-offset-4 hover:underline">Ekosistem</Link>
          {" / "}
          {groups[b.group].title}
        </p>
      </PageHero>

      <Section tone="light">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {b.vision && (
              <p className="border-l-2 border-pella pl-5 text-ink-2">{visionNote}</p>
            )}
            <Prose paragraphs={b.text} className="text-xl" />
            {b.etymology && (
              <p className="text-sm text-ink-2">
                <span className="font-bold">Kavramın anlamı:</span> {b.etymology}.
              </p>
            )}
            {b.items && (
              <div>
                <Eyebrow>Kapsam</Eyebrow>
                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {b.items.map((x) => (
                    <li key={x} className="border-t border-line py-3">{x}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line p-7">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-ink-2">Durum</p>
              <p className="mt-3 font-display text-xl">
                {b.vision ? "Uzun vadeli kurumsal vizyon" : "Faaliyet kolu"}
              </p>
              <p className="mt-4 text-sm text-ink-2">
                Program, başvuru ve içerik ayrıntıları yayına hazırlanıyor.
              </p>
              <div className="mt-6">
                <ButtonLink href="/iletisim" variant="stone">Bilgi alın</ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="dark" pad="py-20">
          <p className="mb-8 font-display text-2xl">{groups[b.group].title} içinde</p>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((r) => <BranchCard key={r.slug} b={r} />)}
          </div>
        </Section>
      )}
    </>
  );
}
