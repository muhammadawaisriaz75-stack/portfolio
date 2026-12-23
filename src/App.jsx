import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ScrollTrigger } from "./lib/gsap.js";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import SitePolish from "./components/SitePolish.jsx";

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch {
    // Storage can be unavailable in restricted browsing contexts.
  }
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [tech, setTech] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme remains available for this session even when storage is blocked.
    }
  }, [theme]);

  useEffect(() => {
    // Filtering projects changes the page height, which moves every reveal below it.
    let timer;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    observer.observe(document.body);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;

    function syncLenis() {
      lenis?.destroy();
      lenis = motionPreference.matches ? undefined : new Lenis({ autoRaf: true, anchors: true });
      lenis?.on("scroll", ScrollTrigger.update);
    }

    syncLenis();
    motionPreference.addEventListener("change", syncLenis);
    return () => {
      motionPreference.removeEventListener("change", syncLenis);
      lenis?.destroy();
    };
  }, []);

  function toggleTheme(event) {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reducedMotion) {
      setTheme(nextTheme);
      return;
    }

    // The new theme opens as a circle from the toggle button.
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
      document.documentElement.dataset.theme = nextTheme;
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.22, 1, .36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => {}); // A skipped transition still applies the theme.
  }

  return (
    <MotionConfig reducedMotion="user">
      <>
        <SitePolish />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main id="main-content">
          <Hero />
          <Projects tech={tech} onClearTech={() => setTech("")} />
          <About />
          <Experience />
          <Skills onSelectTech={setTech} />
          <Education />
          <Contact />
        </main>
        <Footer />
      </>
    </MotionConfig>
  );
}
