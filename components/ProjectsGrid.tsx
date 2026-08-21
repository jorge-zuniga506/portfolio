"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { projects, copy, type Language, type Project } from "@/lib/content";
import ProjectModal from "./ProjectModal";
import ScrollReveal from "./ScrollReveal";

interface ProjectsGridProps {
  language: Language;
  isInIframe: boolean;
}

export default function ProjectsGrid({ language, isInIframe }: ProjectsGridProps) {
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const t = copy[language].work;

  const open = (project: Project, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setSelected(project);
  };

  const close = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <section id="work" className="scroll-section shell pb-10 pt-28">
      <ScrollReveal isInIframe={isInIframe}>
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <h2 className="heading-2">
            {t.title}
            <span className="text-accent-lime">.</span>
          </h2>
          <span className="mono-label text-text-dim">{t.hint}</span>
        </div>
      </ScrollReveal>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, i) => (
          <ScrollReveal
            key={project.id}
            delay={Math.min(i, 5) * 0.07}
            className="h-full"
            isInIframe={isInIframe}
          >
            <button
              type="button"
              onClick={(e) => open(project, e.currentTarget)}
              className="card-border focus-visible-ring group flex h-full w-full flex-col p-[26px] text-left transition-[transform,border-color] duration-300 hover:-translate-y-2 hover:border-accent-lime"
            >
              <div className="mono-label flex justify-between text-text-dim">
                <span>{project.id}</span>
                <span>{project.year}</span>
              </div>

              <div className="relative mt-5 aspect-16/10 w-full overflow-hidden rounded-xl border border-dashed border-white/15 bg-black/35">
                <Image
                  src={project.screenshot}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="heading-3 mb-2 mt-[22px]">{project.title}</h3>

              <p className="m-0 flex-1 text-sm leading-relaxed text-text-soft">
                {project.description[language]}
              </p>

              <div className="mono-label mt-5 flex items-center gap-2 tracking-[0.14em] text-accent-lime transition-[gap] group-hover:gap-3">
                {t.preview} <span aria-hidden="true">→</span>
              </div>
            </button>
          </ScrollReveal>
        ))}
      </div>

      <ProjectModal project={selected} onClose={close} language={language} isInIframe={isInIframe} />
    </section>
  );
}
