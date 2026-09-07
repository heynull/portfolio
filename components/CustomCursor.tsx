"use client";

import { MousePointer2 } from "lucide-react";
import { useEffect, useRef } from "react";

const ENABLE_CURSOR = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const INTERACTIVE_SELECTOR = "a, button, [role='button']";
const NATIVE_CURSOR_SELECTOR = "input, textarea, select, [contenteditable='true']";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const media = window.matchMedia(ENABLE_CURSOR);
    if (!cursor || !media.matches) return;

    const moveCursor = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const useNativeCursor = Boolean(target?.closest(NATIVE_CURSOR_SELECTOR));
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));

      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.dataset.interactive = isInteractive ? "true" : "false";
      cursor.dataset.hidden = useNativeCursor ? "true" : "false";
      document.documentElement.dataset.customCursorReady = "true";
    };

    const hideCursor = () => {
      cursor.dataset.hidden = "true";
    };

    window.addEventListener("pointermove", moveCursor, { passive: true });
    document.addEventListener("pointerleave", hideCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerleave", hideCursor);
      delete document.documentElement.dataset.customCursorReady;
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" data-hidden="true" aria-hidden="true">
      <MousePointer2 />
    </div>
  );
}
