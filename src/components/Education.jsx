import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

export default function Education() {
  return (
    <section className="section section-soft" id="education">
      <div className="content-width">
        <SectionTitle title="Education and languages" />
        <div className="ruled-list">
          {portfolio.education.map((item) => (
            <Reveal key={item.qualification}>
              <article className="ruled-row">
                <div className="ruled-aside">
                  <span>{item.period}</span>
                  {item.current && <span className="tag tag-current">In progress</span>}
                </div>
                <div>
                  <h3>{item.qualification}</h3>
                  <p className="ruled-place">{item.institution}</p>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <div className="ruled-row">
              <h3 className="ruled-aside">Languages</h3>
              <ul className="language-list">
                {portfolio.languages.map((language) => (
                  <li key={language.name}><strong>{language.name}</strong> {language.level}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
