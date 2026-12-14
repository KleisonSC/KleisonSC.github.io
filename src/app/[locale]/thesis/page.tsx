import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { ThesisIntro } from "@/components/thesis/ThesisIntro";
import { MethodologyPlayer } from "@/components/thesis/MethodologyPlayer";
import { ResultsHighlights } from "@/components/thesis/ResultsHighlights";
import { Conclusions } from "@/components/thesis/Conclusions";
import { ThesisDocs } from "@/components/thesis/ThesisDocs";
import { SectionDivider } from "@/components/ui/SectionDivider";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "thesis" });
  return { title: `${t("metaTitle")} · Kleison Silva` };
}

export default async function ThesisPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "thesis" });

  return (
    <>
      <PageHeader kicker={t("kicker")} title={t("title")} subtitle={t("subtitle")} />
      <ThesisIntro />
      <SectionDivider />
      <MethodologyPlayer />
      <SectionDivider flip />
      <ResultsHighlights />
      <Conclusions />
      <ThesisDocs />
    </>
  );
}
