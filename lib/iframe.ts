"use client";

import { useEffect, useState } from "react";

export function useIsInIframe() {
  const [isInIframe, setIsInIframe] = useState(false);

  useEffect(() => {
    const checkIframe = () => {
      try {
        setIsInIframe(window.self !== window.top);
      } catch {
        setIsInIframe(true);
      }
    };

    checkIframe();
    window.addEventListener("message", checkIframe);
    return () => window.removeEventListener("message", checkIframe);
  }, []);

  return isInIframe;
}

export function useIframeScale() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const container = document.querySelector(".iframe-container") as HTMLElement;
      if (container) {
        const containerWidth = container.clientWidth;
        const designWidth = 1440;
        const newScale = Math.min(1, containerWidth / designWidth);
        setScale(newScale);
        container.style.setProperty("--iframe-scale", String(newScale));
      } else {
        setScale(1);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    const container = document.querySelector(".iframe-container");
    if (container) ro.observe(container);
    window.addEventListener("resize", updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  return scale;
}