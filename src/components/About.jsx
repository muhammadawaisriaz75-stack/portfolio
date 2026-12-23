import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { portfolio } from "../data/portfolio.js";
import { gsap } from "../lib/gsap.js";

function AnimatedMetric({ value, label }) {
  const metricRef = useRef(null);
  const isInView = useInView(metricRef, { once: true, amount: 0.8 });
  const shouldReduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, Math.round);

  useEffect(() => {
    if (!isInView) return undefined;
    if (shouldReduceMotion) {
      count.set(value);
      return undefined;
    }

    const controls = animate(count, value, { duration: 1.2, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [count, isInView, shouldReduceMotion, value]);

  return (
    <div ref={metricRef} className="about-stat" role="group" aria-label={`${value} ${label}`}>
      <motion.span className="about-stat-value" aria-hidden="true">{roundedCount}</motion.span>
      <span className="about-stat-label" aria-hidden="true">{label}</span>
    </div>
  );
}

const lead = "I build full-stack web apps and cross-platform mobile apps.";

function ScrollLead() {
  const leadRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (shouldReduceMotion) return undefined;
    const context = gsap.context(() => {
      gsap.from("span", {
        opacity: 0.16,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: leadRef.current, start: "top 85%", end: "bottom 50%", scrub: 0.4 },
      });
    }, leadRef);
    return () => context.revert();
  }, [shouldReduceMotion]);

  return (
    <h2 ref={leadRef} className="about-lead">
      {lead.split(" ").map((word, index) => <span key={index}>{word} </span>)}
    </h2>
  );
}

export default function About() {
  return (
    <section className="section" id="about">
      <div className="content-width">
        <ScrollLead />
        <div className="about-layout">
          <Reveal className="about-stats">
            <AnimatedMetric value={24} label="Projects completed" />
            <AnimatedMetric value={43} label="Cities worldwide" />
          </Reveal>
          <Reveal className="about-copy">
            {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p><strong>Currently:</strong> I’m building Flutter apps with Firebase and Supabase and working on full-stack MERN projects.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
