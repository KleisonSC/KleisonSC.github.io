"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { resultCards, figures } from "@/data/thesis";
import { asset } from "@/lib/asset";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Headline numbers from the report as metric cards, followed by a small gallery
 * of report figures that expand to a lightbox. Every figure is served from
 * /public/tcc/figures; captions are translatable. No result is invented — the
 * metrics come straight from the final report.
 */
export function ResultsHighlights() {
  const t = useTranslations("thesis.results");
  const [open, setOpen] = useState<number | null>(null);

  // Close the lightbox on Escape.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="mb-2 font-display text-2xl font-semibold text-text-primary">
          <span className="text-purple-neon">#</span> {t("title")}
        </h2>
        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-text-muted">{t("lead")}</p>
      </Reveal>

      {/* Metric cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {resultCards.map((c, i) => (
          <Reveal key={c.key} index={i} as="article">
            <div className="group flex h-full flex-col rounded-lg border border-purple-neon/15 bg-bg-secondary/40 p-5 transition-all hover:border-green-acid/40 hover:box-glow-green">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                {t(`cards.${c.key}.title`)}
              </span>
              <span className="mt-2 font-display text-2xl font-bold text-green-acid text-glow-green">
                {t(`cards.${c.key}.metric`)}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {t(`cards.${c.key}.desc`)}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Figure gallery */}
      <Reveal>
        <h3 className="mt-14 mb-5 font-display text-lg font-semibold text-text-primary">
          <span className="text-purple-neon">#</span> {t("figuresTitle")}
        </h3>
      </Reveal>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {figures.map((f, i) => (
          <Reveal key={f.key} index={i}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden rounded-lg border border-purple-neon/15 bg-white/95 transition-all hover:border-green-acid/40 hover:box-glow-green"
            >
              {/* Report figures are rendered on a white plate for legibility. */}
              <img
                src={asset(`/tcc/figures/${f.file}.png`)}
                alt={t(`figures.${f.key}`)}
                loading="lazy"
                className="aspect-[4/3] w-full object-contain p-2"
              />
              <span className="block border-t border-purple-neon/10 bg-bg-secondary/60 px-3 py-2 text-left font-mono text-[0.65rem] leading-snug text-text-muted">
                {t(`figures.${f.key}`)}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-bg-primary/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.figure
              className="max-h-[90vh] max-w-4xl overflow-hidden rounded-lg border border-purple-neon/30"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={asset(`/tcc/figures/${figures[open].file}.png`)}
                alt={t(`figures.${figures[open].key}`)}
                className="max-h-[78vh] w-full bg-white object-contain"
              />
              <figcaption className="bg-bg-secondary px-4 py-3 font-mono text-xs text-text-muted">
                {t(`figures.${figures[open].key}`)}
              </figcaption>
            </motion.figure>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-purple-neon/40 text-text-primary transition-colors hover:border-green-acid hover:text-green-acid"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
