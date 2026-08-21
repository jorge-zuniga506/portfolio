"use client";

import { useState } from "react";
import { copy, type Language } from "@/lib/content";
import Logo from "./Logo";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isInIframe: boolean;
}

const navHrefs = ["#work", "#about", "#stack", "#experience", "#education", "#contact"] as const;

export default function Header({ language, onLanguageChange, isInIframe }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = copy[language];

  const navItems = [
    { label: t.nav.work, href: navHrefs[0] },
    { label: t.nav.about, href: navHrefs[1] },
    { label: t.nav.stack, href: navHrefs[2] },
    { label: t.nav.experience, href: navHrefs[3] },
    { label: t.nav.education, href: navHrefs[4] },
    { label: t.nav.contact, href: navHrefs[5] },
  ];

  return (
    <header className={`fixed inset-x-0 top-0 z-60 border-b border-card-border bg-gradient-to-b from-dark-bg/95 to-dark-bg/35 backdrop-blur-xl ${isInIframe ? "iframe-header" : ""}`}>
      <div className="flex items-center justify-between gap-4 px-5 py-[18px] md:px-7">
        <a
          href={isInIframe ? "#top" : "#top"}
          className="no-outline focus-visible-ring flex items-center gap-3"
          aria-label="Jorge Luis Zuñiga Blanco"
        >
          <Logo />
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[-0.01em]">
              Jorge Zuñiga
            </span>
            <span className="mono-label mt-1 text-[9px] tracking-[0.22em] text-text-dim">
              {t.brandRole}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[13px] tracking-[0.04em] lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-visible-ring text-text-primary/70 transition-colors hover:text-accent-lime"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onLanguageChange(language === "es" ? "en" : "es")}
            className="focus-visible-ring mono-label rounded-full border border-card-border-strong px-3 py-2 tracking-[0.1em] transition-colors hover:border-accent-lime hover:text-accent-lime"
          >
            {t.langLabel}
          </button>

          <a
            href={language === "es" ? "/CV_Visual_ES.docx" : "/CV_Visual_EN.docx"}
            download={language === "es" ? "CV_Jorge_Luis_Zuniga_ES.docx" : "CV_Jorge_Luis_Zuniga_EN.docx"}
            className="focus-visible-ring rounded-full bg-accent-lime px-4 py-[9px] text-xs font-semibold tracking-[0.03em] text-dark-bg transition-colors hover:bg-text-primary"
          >
            {t.cv}
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-label="Menu"
            className="focus-visible-ring rounded-full border border-card-border-strong px-3 py-2 text-sm leading-none transition-colors hover:border-accent-lime hover:text-accent-lime lg:hidden"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="flex flex-col gap-1 border-t border-card-border px-5 py-3 lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="focus-visible-ring rounded px-2 py-2 text-sm text-text-primary/70 transition-colors hover:text-accent-lime"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
