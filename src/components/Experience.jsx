import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="content-width">
        <SectionTitle title={<>From intern to <span className="nowrap">Full-Stack</span> Developer</>} subtitle="I joined BriskDev as an intern and now build full-stack features there." />
        <div className="ruled-list">
          {portfolio.experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.role}`} delay={index * 0.1}>
              <article className="ruled-row">
                <div className="ruled-aside">
                  <span>{item.period}</span>
                  {item.current && <span className="tag tag-current">Current</span>}
                </div>
                <div>
                  <h3>{item.role}</h3>
                  <p className="ruled-place">{item.company}, {item.location}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
