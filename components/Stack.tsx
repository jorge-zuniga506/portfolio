"use client";

import { stack, copy, type Language } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

interface StackProps {
  language: Language;
  isInIframe: boolean;
}

export default function Stack({ language, isInIframe }: StackProps) {
  const t = copy[language];

  return (
    <section id="stack" className={`scroll-section shell pb-28 pt-10 ${isInIframe ? "iframe-section" : ""}`}>
      <ScrollReveal isInIframe={isInIframe}>
        <h2 className="heading-2-sm mb-11">
          {t.stackTitle}
          <span className="text-accent-lime">.</span>
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {stack.map((category, i) => (
          <ScrollReveal key={category.id} delay={i * 0.07} className="h-full" isInIframe={isInIframe}>
            <div className="card-border h-full p-[26px]">
              <div className="mono-label tracking-[0.18em] text-accent-lime">
                {category.title[language]}
              </div>
              <div className="mt-[18px] flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
