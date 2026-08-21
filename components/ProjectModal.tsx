"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { copy, type Language, type Project } from "@/lib/content";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  language: Language;
  isInIframe: boolean;
}

const DOTS = ["#FF5F57", "#FEBC2E", "#C8FF2E"];

export default function ProjectModal({
  project,
  onClose,
  language,
  isInIframe,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const loadedRef = useRef(false);
  const [frameBlocked, setFrameBlocked] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const t = copy[language].modal;
  const isOpen = project !== null;

  // Escape to close.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll and move focus into the dialog.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(id);
    };
  }, [isOpen]);

  // Some sites send X-Frame-Options / CSP frame-ancestors and never render.
  // If the frame has not reported a load after a generous window, fall back
  // to the screenshot instead of showing an empty box. The window is wide
  // enough to cover slower cold-starts and image-heavy pages that take a
  // few seconds to fire `onLoad`, not just an instant framing rejection.
  useEffect(() => {
    if (!isOpen) return;
    loadedRef.current = false;
    setFrameBlocked(false);
    setIframeLoaded(false);
    const id = window.setTimeout(() => {
      if (!loadedRef.current) setFrameBlocked(true);
    }, 9000);
    return () => window.clearTimeout(id);
  }, [isOpen, project?.id]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center p-4 backdrop-blur-[10px] sm:p-7"
          style={{ backgroundColor: "rgba(6,6,7,0.82)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            className="flex max-h-[88vh] w-full max-w-[1120px] flex-col overflow-hidden rounded-[22px] border border-card-border-strong bg-card-bg shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-card-border px-5 py-[18px]">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="hidden gap-1.5 sm:flex">
                  {DOTS.map((color) => (
                    <span
                      key={color}
                      className="block h-[11px] w-[11px] rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-base">{project.title}</div>
                  <div className="mono-label mt-1 tracking-[0.1em] text-text-dim">
                    {project.tags.join(" · ")} · {project.year}
                  </div>
                </div>
              </div>

              <div className="flex flex-none items-center gap-2.5">
                <a
                  href={project.url}
                  target={isInIframe ? "_top" : "_blank"}
                  rel="noreferrer"
                  className="focus-visible-ring whitespace-nowrap rounded-full bg-accent-lime px-4 py-[9px] text-[13px] font-semibold text-dark-bg transition-colors hover:bg-text-primary"
                >
                  {t.openFull} {isInIframe ? "→" : "↗"}
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t.close}
                  className="focus-visible-ring h-9 w-9 rounded-full border border-card-border-strong text-base transition-colors hover:border-accent-lime hover:text-accent-lime"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="relative min-h-[420px] flex-1 bg-dark-bg">
              {frameBlocked ? (
                <div className="flex h-full flex-col items-center justify-center gap-6 p-6">
                  <div className="relative aspect-16/10 w-full max-w-3xl overflow-hidden rounded-xl border border-card-border">
                    <Image
                      src={project.screenshot}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1120px) 100vw, 1120px"
                      className="object-cover"
                    />
                  </div>
                  <p className="m-0 text-sm text-text-muted">{t.unavailable}</p>
                </div>
              ) : (
                <>
                  {!iframeLoaded && (
                    <div className="absolute inset-0 z-1 flex flex-col items-center justify-center gap-3 bg-dark-bg">
                      <span className="relative inline-flex h-2.5 w-2.5">
                        <span className="absolute inset-0 rounded-full bg-accent-lime" />
                        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-lime" />
                      </span>
                      <p className="mono-label tracking-[0.14em] text-text-dim">{t.loading}</p>
                    </div>
                  )}
                  <iframe
                    src={project.url}
                    title={project.title}
                    onLoad={() => {
                      loadedRef.current = true;
                      setIframeLoaded(true);
                    }}
                    // Keeps the browser's own blank/error page dark instead of
                    // flashing a white rectangle inside the dark modal.
                    style={{ colorScheme: "dark" }}
                    className="relative block h-full min-h-[420px] w-full border-0"
                    sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                  />
                </>
              )}
            </div>

            <div className="mono-label flex flex-wrap justify-between gap-3.5 border-t border-card-border px-5 py-3.5 tracking-[0.1em] text-text-dim">
              <span className="truncate">{project.url}</span>
              <span className="flex-none">{t.escHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
