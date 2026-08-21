"use client";

import { education, copy, type Language } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

interface EducationProps {
  language: Language;
  isInIframe: boolean;
}

export default function Education({ language, isInIframe }: EducationProps) {
  const t = copy[language];

  return (
    <section id="education" className={`scroll-section shell pb-28 ${isInIframe ? "iframe-section" : ""}`}>
      <ScrollReveal isInIframe={isInIframe}>
        <h2 className="heading-2-sm mb-11">
          {t.educationTitle}
          <span className="text-accent-lime">.</span>
        </h2>
      </ScrollReveal>

      <div className="flex flex-col">
        {education.map((item, i) => (
          <ScrollReveal key={item.id} delay={i * 0.07} isInIframe={isInIframe}>
            <div
              className={`grid grid-cols-1 items-center gap-4 border-t border-card-border px-2 py-[26px] transition-[background-color,padding] duration-300 hover:bg-accent-lime/5 hover:pl-5 sm:grid-cols-[170px_1fr] sm:gap-6 ${
                i === education.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="mono-label tracking-[0.12em] text-text-dim">
                {item.period[language]}
              </span>

              <div>
                <div className="text-[22px] leading-tight">{item.title[language]}</div>
                <div className="mt-1.5 text-sm text-text-soft">{item.institution}</div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
