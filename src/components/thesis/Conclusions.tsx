"use client";

import { useTranslations } from "next-intl";
import { conclusionKeys } from "@/data/thesis";
import { Reveal } from "@/components/ui/Reveal";

/** Brief synthesis of the main findings — four points, not the full report conclusion. */
export function Conclusions() {
  const t = useTranslations("thesis.conclusions");

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="mb-8 font-display text-2xl font-semibold text-text-primary">
          <span className="text-purple-neon">#</span> {t("title")}
        </h2>
      </Reveal>
      <ul className="max-w-3xl space-y-4">
        {conclusionKeys.map((k, i) => (
          <Reveal key={k} index={i} as="li">
            <div className="flex gap-3">
              <span aria-hidden className="mt-1 font-mono text-sm text-green-acid">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="leading-relaxed text-text-muted">{t(`items.${k}`)}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
