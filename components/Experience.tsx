"use client";

import { experience, copy, type Language } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

interface ExperienceProps {
  language: Language;
}

export default function Experience({ language }: ExperienceProps) {
  const t = copy[language];

  return (
    <section id="experience" className="scroll-section shell pb-28">
      <ScrollReveal>
        <h2 className="heading-2-sm mb-11">
          {t.experienceTitle}
          <span className="text-accent-lime">.</span>
        </h2>
      </ScrollReveal>

      <div className="flex flex-col">
        {experience.map((item, i) => (
          <ScrollReveal key={item.id} delay={i * 0.07}>
            <div
              className={`grid grid-cols-1 items-center gap-4 border-t border-card-border px-2 py-[26px] transition-[background-color,padding] duration-300 hover:bg-accent-lime/5 hover:pl-5 sm:grid-cols-[130px_1fr_auto] sm:gap-6 ${
                i === experience.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="mono-label tracking-[0.12em] text-text-dim">
                {item.startYear} – {item.endYear ?? t.now}
              </span>

              <div>
                <div className="text-[22px] leading-tight">{item.role}</div>
                <div className="mt-1.5 text-sm text-text-soft">
                  {item.company}
                </div>
              </div>

              <span
                className={`mono-label tracking-[0.14em] ${
                  i === 0 ? "text-accent-lime" : "text-text-dim"
                }`}
              >
                {item.type[language]}
              </span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
