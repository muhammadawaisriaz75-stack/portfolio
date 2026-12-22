import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiSmartphone } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";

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

export default function Hero() {
  const role = useTypingEffect(portfolio.roles);

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content content-width">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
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
        </motion.div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.08 }}
        >
          <div className="art-orbit orbit-one" aria-hidden="true" />
          <div className="art-orbit orbit-two" aria-hidden="true" />
          <div className="art-core">
            <img
              src="/Young%20Man%20Cutout%20in%20Checkered%20Shirt.png"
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
        </motion.div>
      </div>
    </section>
  );
}
