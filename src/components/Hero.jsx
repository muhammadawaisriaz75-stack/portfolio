import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiSmartphone } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";
import { gsap } from "../lib/gsap.js";

function useTypingEffect(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return undefined;
    }
    const word = words[wordIndex];
    const finishedTyping = text === word;
    const delay = finishedTyping ? 1600 : deleting ? 42 : 82;
    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text.length === 0) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [deleting, text, wordIndex, words]);

  return text;
}

export default function Hero({ introReady }) {
  const role = useTypingEffect(portfolio.roles);
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const root = heroRef.current;
    if (!root || !introReady || shouldReduceMotion) return undefined;

    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .fromTo(".hero-kicker", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" })
        .fromTo("#hero-title", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.25")
        .fromTo(".hero-intro", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.58, ease: "power3.out" }, "-=0.28")
        .fromTo(".hero-mobile-highlight", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.48, ease: "power3.out" }, "-=0.22")
        .fromTo(".hero-actions .button", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.46, stagger: 0.09, ease: "power3.out" }, "-=0.18")
        .fromTo(".hero-art", { autoAlpha: 0, y: 24, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.82, ease: "power3.out" }, "<")
        .fromTo(".hero-bottom", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.48, ease: "power3.out" }, "-=0.48");
    }, root);

    return () => context.revert();
  }, [introReady, shouldReduceMotion]);

  return (
    <section ref={heroRef} className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content content-width">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="status-dot" /> {portfolio.title}</p>
          <h1 id="hero-title">
            Muhammad
            <br />
            <span className="hero-highlight">Awais.</span>
          </h1>
          <p className="hero-intro">
            <span className="typing-role">{role}<span className="typing-cursor" /></span>
            <br className="desktop-break" /> {portfolio.tagline}
          </p>
          <p className="hero-mobile-highlight">
            <FiSmartphone aria-hidden="true" />
            <span><strong>Mobile Development</strong> · Flutter apps with Firebase and Supabase</span>
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View Projects <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="/muhammad-awais-cv.txt" download>
              Download CV <FiArrowDown aria-hidden="true" />
            </a>
            <a className="button button-outline" href="#contact">Contact Me</a>
          </div>
          <div className="hero-bottom">
            <div className="social-links" aria-label="Social links">
              <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                <FiLinkedin aria-hidden="true" />
              </a>
              <a href={portfolio.github} aria-label="GitHub profile">
                <FiGithub aria-hidden="true" />
              </a>
              <span className="social-divider" />
              <span className="hero-location">{portfolio.location}</span>
            </div>
            <a className="scroll-cue" href="#about">
              Scroll to explore <span><FiArrowDown aria-hidden="true" /></span>
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one" aria-hidden="true" />
          <div className="art-orbit orbit-two" aria-hidden="true" />
          <div className="art-core">
            <img
              src="/Professional%20Portrait%20in%20Black%20Attire.png"
              alt="Muhammad Awais, MERN Stack and Flutter developer from Lahore"
              width="1024"
              height="1535"
              fetchPriority="high"
              decoding="async"
            />
            <i aria-hidden="true" />
          </div>
          <div className="code-card code-card-top" aria-hidden="true">
            <span className="code-dot" />
            <span>const</span> stack = <b>&quot;MERN + Flutter&quot;</b>;
          </div>
          <div className="code-card code-card-bottom" aria-hidden="true">
            <span className="code-line"><i>01</i> const web = <b>&quot;React + Node&quot;</b>;</span>
            <span className="code-line"><i>02</i> const mobile = <b>&quot;Flutter&quot;</b>;</span>
            <span className="code-line"><i>03</i> export {"{"} web, mobile {"}"}</span>
          </div>
          <span className="art-label label-top" aria-hidden="true">FULL-STACK<br />DEVELOPER</span>
          <span className="art-label label-bottom" aria-hidden="true">LAHORE · PK</span>
        </div>
      </div>
    </section>
  );
}
