"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProjectsGrid from "@/components/ProjectsGrid";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import type { Language } from "@/lib/content";

export default function Home() {
  const [language, setLanguage] = useState<Language>("es");

  useEffect(() => {
    const saved = localStorage.getItem("language");
    if (saved === "es" || saved === "en") setLanguage(saved);
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-dark-bg">
      <div className="grid-bg" aria-hidden="true" />
      <CursorGlow />

      <Header language={language} onLanguageChange={changeLanguage} />

      <main className="relative z-2">
        <Hero language={language} />
        <Marquee />
        <ProjectsGrid language={language} />
        <About language={language} />
        <Stack language={language} />
        <Experience language={language} />
        <Contact language={language} />
      </main>

      <div className="relative z-2">
        <Footer language={language} />
      </div>
    </div>
  );
}
