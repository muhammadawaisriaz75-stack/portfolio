import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

export default function Experience() {
  return (
    <section className="section section-experience" id="experience">
      <div className="content-width">
        <SectionTitle eyebrow="Work" title="From intern to Full-Stack Developer." subtitle="I joined BriskDev as an intern and now build full-stack features there." number="02" />
        <div className="timeline">
          {portfolio.experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.role}`} delay={index * 0.1}>
              <article className="timeline-card">
                <div className={`timeline-marker${item.current ? " is-current" : ""}`}><span /></div>
                <div className="experience-period">
                  <span>{item.period}</span>
                  {item.current && <span className="current-badge">Current</span>}
                </div>
                <div className="experience-main">
                  <h3>{item.role}</h3>
                  <div className="experience-company">{item.company} <span>·</span> <FiMapPin aria-hidden="true" /> {item.location}</div>
                  <p>{item.description}</p>
                </div>
                <FiArrowUpRight className="experience-arrow" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
