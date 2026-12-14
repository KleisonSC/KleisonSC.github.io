"use client";

import { useTranslations } from "next-intl";
import { materials } from "@/data/thesis";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Opening block: the research question in two short paragraphs, the general
 * objective called out, and the three materials as tagged cards.
 */
export function ThesisIntro() {
  const t = useTranslations("thesis.intro");
  const tm = useTranslations("thesis.materials");

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-green-acid">
          {t("advisor")}
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-primary">
          {t("context")}
        </p>
      </Reveal>

      <Reveal index={1}>
        <div className="mt-6 max-w-3xl rounded-lg border-l-2 border-purple-neon/60 bg-bg-secondary/30 px-5 py-4">
          <p className="mb-1 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-purple-neon">
            {t("objectiveLabel")}
          </p>
          <p className="leading-relaxed text-text-muted">{t("objective")}</p>
        </div>
      </Reveal>

      <Reveal index={2}>
        <h2 className="mt-12 mb-5 font-display text-xl font-semibold text-text-primary">
          <span className="text-purple-neon">#</span> {t("materialsTitle")}
        </h2>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-3">
        {materials.map((m, i) => (
          <Reveal key={m.key} index={i} as="article">
            <div className="group h-full rounded-lg border border-purple-neon/15 bg-bg-secondary/40 p-5 transition-all hover:border-green-acid/40 hover:box-glow-green">
              <span className="inline-block rounded border border-green-acid/30 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-green-acid">
                {tm(`${m.key}.tag`)}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-text-primary">
                {tm(`${m.key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {tm(`${m.key}.desc`)}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
