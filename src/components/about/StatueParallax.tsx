"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Decorative classical bust (Greek-goddess profile) in neon line-art.
 *
 * Two layered motions:
 *  - parallax: the whole piece drifts/tilts with scroll position.
 *  - "breathing": a slow, subtle scale + lift loop so the statue feels alive,
 *    like a chest rising and falling. Disabled under reduced-motion.
 *
 * Purely ornamental, hidden from assistive tech.
 */
export function StatueParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  // The breath: ~4.5s in-out cycle, a gentle swell and lift.
  const breathing = reduced
    ? {}
    : {
        animate: { scale: [1, 1.025, 1], y: [0, -4, 0] },
        transition: {
          duration: 4.6,
          ease: "easeInOut" as const,
          repeat: Infinity,
        },
      };

  return (
    <div ref={ref} className="pointer-events-none relative h-full w-full" aria-hidden="true">
      <motion.div style={{ y, rotate }} className="h-full w-full">
        <motion.div className="h-full w-full origin-bottom" {...breathing}>
          <svg viewBox="0 0 240 340" className="h-full w-full" fill="none">
            <defs>
              <linearGradient id="statueG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="55%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#6d28d9" />
              </linearGradient>
              {/* Soft neon bloom around the strokes. */}
              <filter id="statueGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g
              stroke="url(#statueG)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              filter="url(#statueGlow)"
            >
              {/* Hair — crown, flowing waves and a gathered bun at the back */}
              <path d="M128 48 q 34 -4 52 26 q 16 26 10 58 q -3 18 -14 30" opacity="0.9" />
              <path d="M150 58 q 22 10 28 34 q 5 20 -3 38" opacity="0.5" />
              <path d="M176 92 q 16 6 20 24 q 3 16 -8 26 q 10 2 10 16" opacity="0.7" />
              <path d="M186 118 q 12 8 10 26" opacity="0.45" />

              {/* Face profile — forehead → nose → lips → chin, facing left */}
              <path d="M128 48 q -22 2 -30 30 q -4 14 0 24 l -12 16 q -4 6 4 10 l 6 2 q -2 10 6 16 q -6 6 2 14 q 10 10 30 8" />
              {/* Brow + eye suggestion */}
              <path d="M96 104 q 10 -3 16 2" opacity="0.8" />
              <path d="M100 112 q 6 3 12 1" opacity="0.6" />
              {/* Lips */}
              <path d="M92 150 q 10 -2 18 0" opacity="0.75" />

              {/* Neck */}
              <path d="M118 178 q 2 16 -4 26 M150 170 q 10 18 16 30" opacity="0.85" />

              {/* Shoulders / chest with classical drapery (the part that 'breathes') */}
              <path d="M78 214 q 60 -34 128 2 l 10 70 q -74 24 -150 2 Z" />
              <path d="M104 220 q 16 46 8 64" opacity="0.5" />
              <path d="M138 214 q 8 50 26 70" opacity="0.5" />
              <path d="M178 220 q -2 40 -18 58" opacity="0.5" />

              {/* Pedestal */}
              <path d="M84 286 l 118 0 l 10 42 l -138 0 Z" />
              <path d="M70 328 l 150 0" />
            </g>

            {/* FWD-style scan lines sweeping across the bust */}
            <g stroke="#a3e635" strokeWidth="0.7" opacity="0.3">
              <line x1="56" y1="130" x2="214" y2="130" strokeDasharray="3 6" />
              <line x1="56" y1="232" x2="224" y2="232" strokeDasharray="3 6" />
            </g>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
