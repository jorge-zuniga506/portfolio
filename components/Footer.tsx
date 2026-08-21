import { copy, type Language } from "@/lib/content";

interface FooterProps {
  language: Language;
  isInIframe: boolean;
}

export default function Footer({ language, isInIframe }: FooterProps) {
  const t = copy[language].footer;

  return (
    <footer className={`shell mono-label flex flex-wrap justify-between gap-3.5 pb-10 pt-6 tracking-[0.14em] text-text-faint ${isInIframe ? "iframe-footer" : ""}`}>
      <span>{t.copyright}</span>
      <span>{t.builtWith}</span>
    </footer>
  );
}
