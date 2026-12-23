import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  ["Projects", "projects"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Education", "education"],
];

// Critically damped: eases in and out without overshooting.
const indicatorSpring = { stiffness: 120, damping: 22, mass: 1 };

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const linksRef = useRef(null);
  const indicatorShown = useRef(false);
  const [indicatorVisible, setIndicatorVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  // Springs keep their speed when the target changes mid-move, so passing several sections stays fluid.
  const indicatorX = useSpring(0, indicatorSpring);
  const indicatorWidth = useSpring(0, indicatorSpring);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      // A single line across the viewport, so only one section is active at a time.
      { rootMargin: "-40% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = linksRef.current;

    function moveIndicator(animate) {
      const link = container.querySelector("a.active");
      setIndicatorVisible(Boolean(link));
      if (link) {
        const move = animate ? "set" : "jump";
        indicatorX[move](link.offsetLeft);
        indicatorWidth[move](link.offsetWidth);
      }
      indicatorShown.current = Boolean(link);
    }

    // Appear in place when hidden, slide when already visible.
    moveIndicator(indicatorShown.current && !shouldReduceMotion);
    // Font loading and breakpoints change the link positions.
    let measured = false;
    const observer = new ResizeObserver(() => {
      if (measured) moveIndicator(false);
      measured = true; // The first callback only reports the initial size.
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [activeSection, indicatorX, indicatorWidth, shouldReduceMotion]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Muhammad Awais, home">
          Muhammad Awais
        </a>
        <div ref={linksRef} className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
          </a>
          <motion.span
            className="nav-indicator"
            style={{ x: indicatorX, width: indicatorWidth, opacity: indicatorVisible ? 1 : 0 }}
            aria-hidden="true"
          />
        </div>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="menu-toggle icon-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
