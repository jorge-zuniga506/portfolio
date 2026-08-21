"use client";

import { copy, type Language } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

interface AboutProps {
  language: Language;
  isInIframe: boolean;
}

export default function About({ language, isInIframe }: AboutProps) {
  const t = copy[language].about;

  return (
    <section id="about" className={`scroll-section shell py-28 ${isInIframe ? "iframe-section" : ""}`}>
      <ScrollReveal isInIframe={isInIframe}>
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2">
          <div>
            <span className="mono-label tracking-[0.2em] text-accent-lime">
              {t.kicker}
            </span>
            <p className="font-instrument-serif mt-6 text-[clamp(26px,3.4vw,42px)] leading-[1.24] tracking-[0.01em] text-text-primary">
              {t.big}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <p className="body-base m-0 text-text-muted">{t.body}</p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-card-border p-[18px]">
                <div className="mono-label tracking-[0.14em] text-text-dim">
                  {t.basedLabel}
                </div>
                <div className="mt-2 text-[17px]">{t.basedValue}</div>
              </div>
              <div className="rounded-2xl border border-card-border p-[18px]">
                <div className="mono-label tracking-[0.14em] text-text-dim">
                  {t.focusLabel}
                </div>
                <div className="mt-2 text-[17px]">{t.focusValue}</div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
