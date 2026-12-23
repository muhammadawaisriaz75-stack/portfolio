import { FiArrowUp, FiGithub, FiLinkedin } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <p>© {new Date().getFullYear()} {portfolio.name}</p>
        <div className="footer-links">
          <a href={portfolio.linkedin} target="_blank" rel="me noopener"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
          <a href={portfolio.github} target="_blank" rel="me noopener"><FiGithub aria-hidden="true" /> GitHub</a>
          <a href="#home"><FiArrowUp aria-hidden="true" /> Back to top</a>
        </div>
      </div>
    </footer>
  );
}
