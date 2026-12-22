import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "../lib/gsap.js";

export default function useGsapReveal({ delay = 0, distance = 30, start = "top 88%" } = {}) {
  const elementRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element || shouldReduceMotion) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: distance, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, [delay, distance, shouldReduceMotion, start]);

  return elementRef;
}
