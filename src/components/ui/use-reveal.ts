"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Проявление блока при прокрутке. Блоки, которые уже в первом экране, не
 * прячутся никогда: статический HTML показывает их сразу, без ожидания
 * JavaScript (иначе первая отрисовка и LCP ждали гидратации). Прячутся только
 * блоки ниже экрана — пока их не видно — и проявляются при подлёте.
 * Срабатывает один раз. Под prefers-reduced-motion эффекта нет.
 */
export function useReveal(ref: RefObject<HTMLElement | null>): string {
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      // threshold 0: блок проявляется, как только его верх входит в экран.
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return state === "hidden" ? "reveal reveal-hidden" : "reveal";
}
