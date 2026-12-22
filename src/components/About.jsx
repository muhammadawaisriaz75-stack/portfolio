import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { portfolio } from "../data/portfolio.js";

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

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="content-width">
        <SectionTitle eyebrow="About" title="I build web and mobile apps." number="01" />
        <div className="about-layout">
          <Reveal className="about-lead">
            <span className="about-mark" aria-hidden="true">“</span>
            <p>I build with <em>React, Node.js, and Flutter.</em></p>
            <div className="about-location"><FiMapPin aria-hidden="true" /> {portfolio.location}</div>
          </Reveal>
          <Reveal className="about-details">
            <p>{portfolio.about}</p>
            <p className="about-currently"><span>Currently</span> I’m building Flutter apps with Firebase and Supabase and working on full-stack MERN projects.</p>
            <div className="about-stats" aria-label="Portfolio statistics">
              <AnimatedMetric value={24} label="Projects completed" />
              <AnimatedMetric value={43} label="Cities worldwide" />
            </div>
            <a className="text-link" href="#experience">My work at BriskDev <FiArrowUpRight aria-hidden="true" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
