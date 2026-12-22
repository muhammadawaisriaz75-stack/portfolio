import { FiArrowUp, FiGithub, FiLinkedin } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";
import LahoreClock from "./LahoreClock.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <a className="footer-brand" href="#home"><span className="brand-mark">M<span>.</span></span> Muhammad Awais</a>
        <p className="footer-credit">Designed and built by Awais in Lahore <LahoreClock /></p>
        <div className="footer-right">
          <div className="footer-socials">
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><FiLinkedin /></a>
            <a href={portfolio.github} aria-label="GitHub profile"><FiGithub /></a>
          </div>
          <span>© {new Date().getFullYear()} {portfolio.name}</span>
          <a className="back-to-top" href="#home" aria-label="Back to top"><FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
