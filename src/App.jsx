import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import PageLoader from "./components/PageLoader.jsx";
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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme remains available for this session even when storage is blocked.
    }
  }, [theme]);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;

    function syncLenis() {
      lenis?.destroy();
      lenis = motionPreference.matches ? undefined : new Lenis({ autoRaf: true, anchors: true });
    }

    syncLenis();
    motionPreference.addEventListener("change", syncLenis);
    return () => {
      motionPreference.removeEventListener("change", syncLenis);
      lenis?.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <>
        <PageLoader />
        <SitePolish />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar theme={theme} onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </>
    </MotionConfig>
  );
}
