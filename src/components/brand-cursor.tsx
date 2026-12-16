"use client";

import { useEffect, useRef } from "react";

/** Elements where the ring grows to show something can be clicked. */
const INTERACTIVE = "a, button, [role='button'], label, summary, select";
/** Elements that keep the system cursor, such as the text cursor in fields. */
const NATIVE = "input, textarea, [contenteditable='true'], iframe";
/** Burgundy surfaces, where the cursor turns white to stay visible. */
const DARK = "[data-surface='brand'], .bg-brand-primary";

/** How far the ring closes the gap to the pointer on each frame (0 to 1). */
const FOLLOW = 0.18;

/**
 * Brand cursor: a small burgundy dot that tracks the pointer exactly and a thin
 * ring that eases in behind it. The ring grows over links and buttons, and both
 * turn white over burgundy surfaces.
 *
 * On whenever the device has a mouse or trackpad, including touchscreen
 * laptops that report touch as their main input. Touch screens and keyboards
 * keep the system cursor, as do text fields and embedded frames. Visitors who
 * prefer reduced motion (Windows turns this on when "Animation effects" is
 * off) get the same cursor without the trailing ring. Nothing renders until
 * the pointer first moves, so it never affects page load.
 */
export function BrandCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // `any-` rather than the primary input, so a touchscreen laptop with a mouse qualifies.
    const media = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let frame = 0;
    let active = false;
    const pointer = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };

    const tick = () => {
      // With reduced motion the ring stays on the pointer instead of trailing it.
      const follow = reducedMotion.matches ? 1 : FOLLOW;
      trail.x += (pointer.x - trail.x) * follow;
      trail.y += (pointer.y - trail.y) * follow;
      ring.current?.style.setProperty("translate", `${trail.x}px ${trail.y}px`);
      // Stop once the ring has caught up; the next move starts it again.
      const settled = Math.abs(pointer.x - trail.x) < 0.1 && Math.abs(pointer.y - trail.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const setState = (name: string, on: boolean) => {
      if (on) root.dataset[name] = "";
      else delete root.dataset[name];
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!active) {
        // First move: start the ring on the pointer rather than flying in from the corner.
        active = true;
        trail.x = pointer.x;
        trail.y = pointer.y;
        setState("cursor", true);
      }
      dot.current?.style.setProperty("translate", `${pointer.x}px ${pointer.y}px`);
      const target = event.target instanceof Element ? event.target : null;
      setState("cursorHidden", !!target?.closest(NATIVE));
      setState("cursorHover", !!target?.closest(INTERACTIVE));
      setState("cursorDark", !!target?.closest(DARK));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onDown = () => setState("cursorDown", true);
    const onUp = () => setState("cursorDown", false);
    const onLeave = () => setState("cursorHidden", true);

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      active = false;
      for (const name of ["cursor", "cursorHidden", "cursorHover", "cursorDark", "cursorDown"])
        setState(name, false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };

    const start = () => {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    };

    const sync = () => (media.matches ? start() : stop());
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <>
      <div ref={dot} aria-hidden="true" data-brand-cursor="dot" />
      <div ref={ring} aria-hidden="true" data-brand-cursor="ring" />
    </>
  );
}
