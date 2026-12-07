"use client";

import { useRef, type ReactNode } from "react";
import { useReveal } from "./use-reveal";
import { cn } from "./cn";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Задержка старта анимации, мс — для мягкого каскада в сетках и списках. */
  delayMs?: number;
}

/**
 * Проявление блока при попадании во вьюпорт (см. use-reveal.ts и .reveal в
 * globals.css). Блоки первого экрана видны сразу, без ожидания JavaScript.
 */
export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const revealClass = useReveal(localRef);

  return (
    <div
      ref={localRef}
      className={cn(revealClass, className)}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
