import { FiBookOpen, FiGlobe } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

export default function Education() {
  return (
    <section className="section section-education" id="education">
      <div className="content-width">
        <SectionTitle eyebrow="Education" title="I studied at Superior College and now study IT at Virtual University." />
        <div className="education-layout">
          <div className="education-list">
            {portfolio.education.map((item, index) => (
              <Reveal key={item.qualification} delay={index * 0.1}>
                <article className="education-card">
                  <span className="education-icon"><FiBookOpen aria-hidden="true" /></span>
                  <div><span className="education-period">{item.period}</span><h3>{item.qualification}</h3><p>{item.institution}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="languages-card" delay={0.12}>
            <div className="languages-heading"><span className="education-icon"><FiGlobe aria-hidden="true" /></span><h3>Languages</h3></div>
            {portfolio.languages.map((language) => (
              <div className="language-row" key={language.name}><span>{language.name}</span><span>{language.level}</span></div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
