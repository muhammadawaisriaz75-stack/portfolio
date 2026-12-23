import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";
import TechIcon from "./TechIcon.jsx";

// Skills whose name differs from the one used in a project's techStack.
const techNames = {
  "JavaScript (ES6+)": "JavaScript",
  "JWT Authentication": "JWT",
};

function Skill({ skill, onSelectTech }) {
  const tech = techNames[skill] ?? skill;
  const count = portfolio.projects.filter((project) => project.techStack.includes(tech)).length;

  if (!count) return <li><TechIcon technology={skill} /> {skill}</li>;

  return (
    <li>
      <a
        className="skill-link"
        href="#projects"
        onClick={() => onSelectTech(tech)}
        aria-label={`${skill}: show ${count} ${count === 1 ? "project" : "projects"}`}
      >
        <TechIcon technology={skill} /> <span>{skill}</span> <small>{count}</small>
      </a>
    </li>
  );
}

export default function Skills({ onSelectTech }) {
  return (
    <section className="section" id="skills">
      <div className="content-width">
        <SectionTitle title="Tools I use" subtitle="Select an underlined tool to see the projects I built with it." />
        <div className="ruled-list">
          {portfolio.skills.map((group) => (
            <Reveal key={group.category}>
              <div className="ruled-row skill-row">
                <h3 className="ruled-aside">{group.category}</h3>
                <ul className="skill-list">
                  {group.items.map((skill) => <Skill key={skill} skill={skill} onSelectTech={onSelectTech} />)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
