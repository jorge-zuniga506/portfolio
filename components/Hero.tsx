"use client";

import { motion } from "framer-motion";
import { copy, type Language } from "@/lib/content";

interface HeroProps {
  language: Language;
  isInIframe: boolean;
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 34 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] as const },
});

export default function Hero({ language, isInIframe }: HeroProps) {
  const t = copy[language].hero;
  const cvText = copy[language];

  return (
    <section
      id="top"
      className={`shell flex min-h-screen flex-col justify-center pb-16 pt-[150px] ${isInIframe ? "iframe-hero" : ""}`}
    >
      <motion.div
        {...rise(0.05)}
        className="mono-label flex items-center gap-3.5 tracking-[0.2em] text-text-soft"
      >
        <span className="relative inline-flex h-2 w-2">
          <span className="absolute inset-0 rounded-full bg-accent-lime" />
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-lime" />
        </span>
        {t.available}
      </motion.div>

      <h1 className="heading-1 mt-6">
        <motion.span {...rise(0.1)} className="block">
          {t.firstName}
        </motion.span>
        <motion.span {...rise(0.2)} className="block">
          {t.lastName}{" "}
          <span className="font-instrument-serif font-normal italic text-accent-lime">
            {t.accent}
          </span>
        </motion.span>
      </h1>

      <motion.div
        {...rise(0.32)}
        className="mt-11 flex flex-wrap items-end justify-between gap-9"
      >
        <p className="body-base m-0 max-w-[520px] text-lg text-text-muted">
          {t.lede}
        </p>

        <div className="flex flex-col sm:flex-row gap-8 sm:gap-11 items-end sm:items-end w-full sm:w-auto">
          <div className="flex gap-8 sm:gap-11 w-full sm:w-auto">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <div className="display-stat">{stat.value}</div>
                <div className="mono-label mt-2 tracking-[0.14em] text-text-dim">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-8 sm:mt-0">
            <a
              href={language === "es" ? "/CV_Visual_ES.docx" : "/CV_Visual_EN.docx"}
              download={language === "es" ? "CV_Jorge_Luis_Zuniga_ES.docx" : "CV_Jorge_Luis_Zuniga_EN.docx"}
              className="focus-visible-ring rounded-full bg-accent-lime px-5 py-[11px] text-xs font-semibold tracking-[0.03em] text-dark-bg transition-colors hover:bg-text-primary whitespace-nowrap"
            >
              {cvText.cvLong}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
