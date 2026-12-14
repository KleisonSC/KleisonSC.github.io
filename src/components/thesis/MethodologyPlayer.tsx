"use client";

import { useMemo, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  methodSteps,
  localizedVideoLocales,
  localizedPosterLocales,
  type MethodPhase,
} from "@/data/thesis";
import { asset } from "@/lib/asset";
import { clsx } from "@/lib/clsx";
import { Reveal } from "@/components/ui/Reveal";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const PHASE_ORDER: MethodPhase[] = ["theory", "experimental", "numerical"];

/**
 * Interactive walk-through of the study's nine animations. A step selector
 * (grouped by phase) drives a single <video> on the right; only the selected
 * clip is ever fetched (preload="none" + poster), so the page stays light.
 * Videos are silent explanatory animations: they autoplay on select unless the
 * visitor prefers reduced motion, and always expose native controls.
 */
export function MethodologyPlayer() {
  const t = useTranslations("thesis.methodology");
  const locale = useLocale();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  // The base /tcc/videos (and /tcc/posters) folder holds the Portuguese
  // originals; a locale with its own rendered set lives in a subfolder. Locales
  // without a translated set fall back to Portuguese, flagged by a small note.
  const hasOwnSet = localizedVideoLocales.includes(locale);
  const videoDir = hasOwnSet ? `/tcc/videos/${locale}` : "/tcc/videos";
  // Posters: base Portuguese posters always exist; a localized video set only
  // has posters if it is listed. When none, show the clip's own first frame.
  const posterAvailable = hasOwnSet ? localizedPosterLocales.includes(locale) : true;
  const posterDir = hasOwnSet ? `/tcc/posters/${locale}` : "/tcc/posters";
  const ptFallback = locale !== "pt" && !hasOwnSet;

  const grouped = useMemo(() => {
    return PHASE_ORDER.map((phase) => ({
      phase,
      steps: methodSteps.filter((s) => s.phase === phase),
    }));
  }, []);

  const step = methodSteps[active];

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="mb-2 font-display text-2xl font-semibold text-text-primary">
          <span className="text-purple-neon">#</span> {t("title")}
        </h2>
        <p className={`${ptFallback ? "mb-3" : "mb-8"} max-w-2xl text-sm leading-relaxed text-text-muted`}>
          {t("lead")}
        </p>
        {ptFallback && (
          <p className="mb-8 font-mono text-[0.7rem] text-text-muted/80">{t("ptNote")}</p>
        )}
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_1.4fr]">
        {/* Step selector */}
        <div className="order-2 lg:order-none">
          {grouped.map((group) => (
            <div key={group.phase} className="mb-5 last:mb-0">
              <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-green-acid/80">
                {t(`phases.${group.phase}`)}
              </p>
              <ul className="space-y-1.5">
                {group.steps.map((s) => {
                  const idx = methodSteps.indexOf(s);
                  const isActive = idx === active;
                  return (
                    <li key={s.key}>
                      <button
                        type="button"
                        onClick={() => setActive(idx)}
                        aria-current={isActive}
                        className={clsx(
                          "flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-all",
                          isActive
                            ? "border-green-acid/50 bg-green-acid/5 box-glow-green"
                            : "border-purple-neon/15 bg-bg-secondary/30 hover:border-purple-neon/40",
                        )}
                      >
                        <span
                          className={clsx(
                            "font-mono text-xs tabular-nums",
                            isActive ? "text-green-acid" : "text-text-muted",
                          )}
                        >
                          {String(s.n).padStart(2, "0")}
                        </span>
                        <span
                          className={clsx(
                            "text-sm",
                            isActive ? "text-text-primary" : "text-text-muted",
                          )}
                        >
                          {t(`steps.${s.key}.title`)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Player */}
        <div className="order-1 lg:order-none">
          <div className="overflow-hidden rounded-xl border border-purple-neon/20 bg-bg-secondary/40">
            <div className="relative aspect-video w-full bg-black">
              <video
                key={`${locale}-${step.file}`}
                className="h-full w-full"
                src={asset(`${videoDir}/${step.file}.mp4`)}
                poster={posterAvailable ? asset(`${posterDir}/${step.file}.png`) : undefined}
                controls
                playsInline
                muted
                preload={posterAvailable ? "none" : "metadata"}
                autoPlay={!reduced}
              />
            </div>
            <div className="p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="font-mono text-xs text-purple-neon">
                      {String(step.n).padStart(2, "0")} / 09
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-green-acid/70">
                      {t(`phases.${step.phase}`)}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {t(`steps.${step.key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {t(`steps.${step.key}.desc`)}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
