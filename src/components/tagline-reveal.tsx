"use client";

import { useEffect, useRef } from "react";

/**
 * Large tagline whose words move from a muted colour to full colour, one at a
 * time in reading order, as they cross a trigger line in the viewport.
 *
 * Words render at full colour on the server and without JavaScript; they are
 * only muted once the observer is armed. Reduced motion skips the effect.
 */
export function TaglineReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    const observer = new IntersectionObserver(
      (entries) => {
        // Words crossing the line in the same frame still activate one after another.
        entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              words.indexOf(a.target as HTMLElement) - words.indexOf(b.target as HTMLElement),
          )
          .forEach((entry, i) => {
            const word = entry.target as HTMLElement;
            word.style.transitionDelay = `${i * 40}ms`;
            word.dataset.active = "";
            observer.unobserve(word);
          });
      },
      // Trigger line at 65% of the viewport height.
      { rootMargin: "0px 0px -35% 0px", threshold: 1 },
    );

    root.dataset.armed = "";
    words.forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, []);

  return (
    <p ref={ref} className="group/tagline max-w-170 heading-3 text-foreground">
      {/* Authored line breaks apply from lg up; narrower screens wrap with text-wrap: balance. */}
      {lines.map((line) => (
        <span key={line} className="lg:block">
          {line.split(" ").map((word, i) => (
            <span
              key={`${word}-${i}`}
              data-word
              // Muted words use a solid colour that still passes WCAG contrast for
              // large text (3:1), so they stay readable before they're revealed.
              className="transition-colors duration-500 ease-brand group-data-armed/tagline:text-muted-large group-data-armed/tagline:data-active:text-foreground"
            >
              {word}{" "}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
