import type { Metadata } from "next";
import { PageHero, Section } from "@/components/site/ui";

export const metadata: Metadata = { title: "İletişim" };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="İletişim"
        lead="Kurumsal iş birlikleri, üyelik ve program soruları için."
      />
      <Section tone="light">
        {/* TODO: İletişim e-postası, başvuru formu ve sosyal bağlantılar yayın öncesi eklenecek. */}
        <p className="max-w-xl text-lg text-ink-2">
          İletişim kanalları yayına hazırlanıyor.
        </p>
      </Section>
    </>
  );
}
