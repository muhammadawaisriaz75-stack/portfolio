import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";
import { gsap } from "../lib/gsap.js";
import { introReady } from "../lib/preloader.js";
import LahoreClock from "./LahoreClock.jsx";

function HeroPortrait() {
  const stageRef = useRef(null);
  const previewRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  // Sweep the lens across once so visitors discover the second photo.
  useLayoutEffect(() => {
    if (shouldReduceMotion) return undefined;
    const stage = stageRef.current;
    let active = true;
    introReady.then(() => {
      if (!active) return;
      previewRef.current = gsap.fromTo(
        stage,
        { "--lens-x": "24%", "--lens-y": "78%" },
        {
          "--lens-x": "74%",
          "--lens-y": "62%",
          duration: 2,
          delay: 1.6,
          ease: "sine.inOut",
          immediateRender: false,
          scrollTrigger: { trigger: stage, start: "top 55%", once: true },
          onStart: () => stage.classList.add("is-peeking"),
          onComplete: () => stage.classList.remove("is-peeking"),
        },
      );
    });
    return () => {
      active = false;
      previewRef.current?.scrollTrigger?.kill();
      previewRef.current?.kill();
      stage.classList.remove("is-peeking");
    };
  }, [shouldReduceMotion]);

  function moveLens(event) {
    if (event.pointerType !== "mouse") return;
    previewRef.current?.kill();
    const stage = stageRef.current;
    const bounds = stage.getBoundingClientRect();
    stage.style.setProperty("--lens-x", `${event.clientX - bounds.left}px`);
    stage.style.setProperty("--lens-y", `${event.clientY - bounds.top}px`);
    stage.classList.add("is-peeking");
  }

  return (
    <div
      ref={stageRef}
      className={`hero-stage${flipped ? " is-flipped" : ""}`}
      onPointerMove={moveLens}
      onPointerLeave={() => stageRef.current.classList.remove("is-peeking")}
      onClick={() => setFlipped((current) => !current)}
    >
      <div className="hero-layer">
        <img
          src="/portrait-formal.webp"
          alt="Muhammad Awais, MERN Stack and Flutter developer from Lahore"
          width="900"
          height="1349"
          fetchPriority="high"
        />
      </div>
      <div className="hero-layer hero-layer-casual" aria-hidden="true">
        <img src="/portrait-casual.webp" alt="" width="900" height="1349" decoding="async" />
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (shouldReduceMotion) return undefined;

    let active = true;
    let timeline;
    const context = gsap.context(() => {
      timeline = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } })
        .from(".hero-stage", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, clearProps: "clipPath" })
        .from(".hero-line > span", { yPercent: 110, duration: 0.9, stagger: 0.1 }, 0.15)
        .from(".hero-stage .hero-layer:first-child img", { yPercent: 14, duration: 1.1 }, 0.25)
        .from(".hero-fade", { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.08 }, 0.55);
    }, heroRef);
    introReady.then(() => { if (active) timeline.play(); });

    return () => {
      active = false;
      context.revert();
    };
  }, [shouldReduceMotion]);

  return (
    <section ref={heroRef} className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-status hero-fade"><span className="status-dot" /> Full-Stack Developer at BriskDev</p>
        <h1 id="hero-title">
          <span className="hero-line"><span>Muhammad</span></span>{" "}
          <span className="hero-line"><span>Awais</span></span>
        </h1>
        <p className="hero-intro hero-fade">
          MERN Stack and Flutter developer from Lahore. I build web apps with React and Node.js, and mobile apps with Flutter.
        </p>
        <div className="hero-actions hero-fade">
          <a className="button button-primary" href="#projects">View projects <FiArrowDown aria-hidden="true" /></a>
          <a className="button button-outline" href="#contact">Contact me <FiArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="hero-bottom hero-fade">
          <a href={portfolio.github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> GitHub</a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
          <a href="/muhammad-awais-cv.pdf" download><FiArrowDown aria-hidden="true" /> Download CV</a>
          <LahoreClock />
        </div>
      </div>
      <HeroPortrait />
    </section>
  );
}
