"use client";

import { useTranslations } from "next-intl";
import { thesisDocs } from "@/data/thesis";
import { asset } from "@/lib/asset";
import { DownloadIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

/** Download the full report — PDF and editable Word, served from /public. */
export function ThesisDocs() {
  const t = useTranslations("thesis.docs");

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <div className="rounded-xl border border-purple-neon/20 bg-bg-secondary/40 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-text-primary">
            <span className="text-purple-neon">#</span> {t("title")}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">{t("lead")}</p>

          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={asset(thesisDocs.pdf)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-purple-neon px-5 py-2.5 text-sm font-medium text-bg-primary transition-all hover:bg-purple-neon/90 hover:box-glow-purple"
            >
              <DownloadIcon size={16} />
              {t("pdf")}
            </a>
            <a
              href={asset(thesisDocs.docx)}
              download
              className="inline-flex items-center gap-2 rounded border border-green-acid/60 px-5 py-2.5 text-sm font-medium text-green-acid transition-all hover:bg-green-acid/10 hover:box-glow-green"
            >
              <DownloadIcon size={16} />
              {t("docx")}
            </a>
          </div>

          <p className="mt-4 font-mono text-[0.7rem] text-text-muted">{t("note")}</p>
        </div>
      </Reveal>
    </section>
  );
}
