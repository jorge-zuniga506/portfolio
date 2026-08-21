"use client";

import { copy, email, phone, phoneHref, social, type Language } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

interface ContactProps {
  language: Language;
  isInIframe: boolean;
}

export default function Contact({ language, isInIframe }: ContactProps) {
  const t = copy[language];

  return (
    <section id="contact" className={`scroll-section shell pb-24 ${isInIframe ? "iframe-section" : ""}`}>
      <ScrollReveal isInIframe={isInIframe}>
        <div
          className="relative overflow-hidden rounded-[28px] border border-accent-lime/30 p-[clamp(36px,6vw,80px)]"
          style={{
            background:
              "radial-gradient(120% 140% at 0% 0%, rgba(200,255,46,.12), rgba(200,255,46,0) 55%)",
          }}
        >
          <span className="mono-label tracking-[0.2em] text-accent-lime">
            {t.contact.kicker}
          </span>

          <h2 className="mt-5 text-[clamp(32px,6.6vw,86px)] font-medium leading-[0.95] tracking-[-0.04em] text-balance">
            {t.contact.title}
          </h2>

          <div className="mt-8 flex flex-col items-start gap-2">
            <a
              href={`mailto:${email}`}
              className="focus-visible-ring font-instrument-serif inline-block border-b border-accent-lime/40 text-[clamp(24px,4vw,46px)] italic text-accent-lime"
            >
              {email}
            </a>
            <a
              href={`tel:${phoneHref}`}
              className="focus-visible-ring font-instrument-serif inline-block border-b border-accent-lime/40 text-[clamp(18px,2.6vw,28px)] italic text-accent-lime"
            >
              {phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={language === "es" ? "/CV_Visual_ES.docx" : "/CV_Visual_EN.docx"}
              download={language === "es" ? "CV_Jorge_Luis_Zuniga_ES.docx" : "CV_Jorge_Luis_Zuniga_EN.docx"}
              className="focus-visible-ring rounded-full bg-accent-lime px-[22px] py-[13px] text-sm font-semibold text-dark-bg transition-colors hover:bg-text-primary"
            >
              {t.cvLong} ↗
            </a>
            {social.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={isInIframe ? "_top" : "_blank"}
                rel="noreferrer"
                className="focus-visible-ring rounded-full border border-card-border-strong px-[22px] py-[13px] text-sm transition-colors hover:border-accent-lime hover:text-accent-lime"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
