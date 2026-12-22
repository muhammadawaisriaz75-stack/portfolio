import { FiCode, FiCpu, FiDatabase, FiLayers, FiMonitor, FiSmartphone, FiTool, FiZap } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";
import SkillBadge from "./SkillBadge.jsx";

const icons = {
  frontend: FiMonitor,
  backend: FiCode,
  database: FiDatabase,
  mobile: FiSmartphone,
  devops: FiZap,
  ai: FiCpu,
  concepts: FiLayers,
  tools: FiTool,
};

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section section-skills" id="skills">
      <div className="content-width">
        <SectionTitle eyebrow="Skills" title="Tools I use." subtitle="I use this stack across MERN web projects and Flutter apps." number="03" />
        <div className="skills-grid">
          {portfolio.skills.map((group, groupIndex) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.category} delay={(groupIndex % 4) * 0.07}>
                <motion.article
                  className="skill-group"
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="skill-group-heading">
                    <span className="skill-icon"><Icon aria-hidden="true" /></span>
                    <h3>{group.category}</h3>
                  </div>
                  <div className="skill-badges">
                    {group.items.map((skill) => (
                      <SkillBadge key={skill}>{skill}</SkillBadge>
                    ))}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
