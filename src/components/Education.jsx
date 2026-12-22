import { FiBookOpen, FiGlobe } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

export default function Education() {
  return (
    <section className="section section-education" id="education">
      <div className="content-width">
        <SectionTitle eyebrow="Education" title="Education & languages." subtitle="My academic background and spoken languages." />
        <div className="education-layout">
          <div className="education-list">
            {portfolio.education.map((item, index) => (
              <Reveal key={item.qualification} delay={index * 0.1}>
                <article className={`education-card${item.current ? " education-card-current" : ""}`}>
                  <span className="education-icon"><FiBookOpen aria-hidden="true" /></span>
                  <div className="education-card-content">
                    <div className="education-meta">
                      <span className="education-period">{item.period}</span>
                      {item.current && <span className="education-status">In progress</span>}
                    </div>
                    <h3>{item.qualification}</h3>
                    <p>{item.institution}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="languages-card" delay={0.12}>
            <div className="languages-heading">
              <span className="education-icon"><FiGlobe aria-hidden="true" /></span>
              <div>
                <span className="languages-kicker">Communication</span>
                <h3>Languages</h3>
              </div>
            </div>
            {portfolio.languages.map((language) => (
              <div className="language-row" key={language.name}>
                <span>{language.name}</span>
                <span className="language-level">{language.level}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
