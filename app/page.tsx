"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProjectsGrid from "@/components/ProjectsGrid";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import { useIsInIframe } from "@/lib/iframe";
import type { Language } from "@/lib/content";

export default function Home() {
  const [language, setLanguage] = useState<Language>("es");
  const isInIframe = useIsInIframe();

  useEffect(() => {
    const saved = localStorage.getItem("language");
    if (saved === "es" || saved === "en") {
      setLanguage(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;
  };

  return (
    <div className={`relative min-h-screen w-full overflow-x-hidden bg-dark-bg ${isInIframe ? "iframe-container" : ""}`}>
      {!isInIframe && <div className="grid-bg" aria-hidden="true" />}
      {!isInIframe && <CursorGlow />}

      <Header language={language} onLanguageChange={changeLanguage} isInIframe={isInIframe} />

      <main className="relative z-2">
        <Hero language={language} isInIframe={isInIframe} />
        <Marquee isInIframe={isInIframe} />
        <ProjectsGrid language={language} isInIframe={isInIframe} />
        <About language={language} isInIframe={isInIframe} />
        <Stack language={language} isInIframe={isInIframe} />
        <Experience language={language} isInIframe={isInIframe} />
        <Education language={language} isInIframe={isInIframe} />
        <Contact language={language} isInIframe={isInIframe} />
      </main>

      <div className="relative z-2">
        <Footer language={language} isInIframe={isInIframe} />
      </div>
    </div>
  );
}
