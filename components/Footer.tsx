import { copy, type Language } from "@/lib/content";

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const t = copy[language].footer;

  return (
    <footer className="shell mono-label flex flex-wrap justify-between gap-3.5 pb-10 pt-6 tracking-[0.14em] text-text-faint">
      <span>{t.copyright}</span>
      <span>{t.builtWith}</span>
    </footer>
  );
}
