"use client";

import { forwardRef, useRef, type ElementType, type HTMLAttributes } from "react";
import { useReveal } from "./use-reveal";
import { cn } from "./cn";
import { mergeRefs } from "./merge-refs";

export type SectionSpacing = "sm" | "md" | "lg" | "none";
export type SectionTone = "bg" | "surface" | "surface-alt";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  spacing?: SectionSpacing;
  tone?: SectionTone;
}

const spacingClasses: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-8 md:py-12",
  md: "py-12 md:py-16",
  lg: "py-16 md:py-24",
};

const toneClasses: Record<SectionTone, string> = {
  bg: "bg-bg",
  surface: "bg-surface",
  "surface-alt": "bg-surface-alt",
};

/** Каждая секция страницы проявляется при попадании во вьюпорт — см. .reveal в globals.css. */
export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { as: Comp = "section", spacing = "md", tone = "bg", className, ...props },
  forwardedRef,
) {
  const localRef = useRef<HTMLElement | null>(null);
  const revealClass = useReveal(localRef);

  return (
    <Comp
      ref={mergeRefs(forwardedRef, localRef)}
      className={cn(
        revealClass,
        spacingClasses[spacing],
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
});
