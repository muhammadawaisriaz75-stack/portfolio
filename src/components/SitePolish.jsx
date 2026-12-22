import { useEffect, useRef } from "react";

export default function SitePolish() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return undefined;

    const cursor = cursorRef.current;
    function moveCursor(event) {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.classList.add("is-visible");
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle("is-hovering", Boolean(target?.closest("a, button, [role='button']")));
    }
    function hideCursor() {
      cursor.classList.remove("is-visible", "is-hovering");
    }

    window.addEventListener("pointermove", moveCursor, { passive: true });
    document.documentElement.addEventListener("pointerleave", hideCursor);
    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.documentElement.removeEventListener("pointerleave", hideCursor);
    };
  }, []);

  return (
    <span ref={cursorRef} className="cursor-dot" aria-hidden="true" />
  );
}
