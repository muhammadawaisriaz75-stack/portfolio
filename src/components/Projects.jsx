import { useCallback, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio } from "../data/portfolio.js";
import SectionTitle from "./SectionTitle.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";

const filters = ["All", "Full-Stack", "Frontend", "Mobile"];
const defaultProjectCount = 6;

// Widths that always fill the 12-column grid, whichever filter is active.
function getCardSize(index, total) {
  if (total < 6) return total % 2 && index === 0 ? "wide" : "half";
  if (index === 0) return "wide";
  return index <= 2 ? "half" : "third";
}

export default function Projects({ tech, onClearTech }) {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [openId, setOpenId] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const projects = useMemo(
    () => portfolio.projects.filter((project) => tech
      ? project.techStack.includes(tech)
      : filter === "All" || project.category === filter),
    [filter, tech],
  );
  const visibleProjects = showAll ? projects : projects.slice(0, defaultProjectCount);

  const activeFilter = tech ? "" : filter;
  const openProject = projects.find((project) => project.id === openId);

  const closeProject = useCallback(() => setOpenId(null), []);
  const stepProject = useCallback((direction) => {
    setOpenId((current) => {
      const index = projects.findIndex((project) => project.id === current);
      return projects[(index + direction + projects.length) % projects.length].id;
    });
  }, [projects]);

  function selectFilter(category) {
    onClearTech();
    setFilter(category);
    setShowAll(false);
  }

  return (
    <section className="section section-soft" id="projects">
      <div className="content-width">
        <SectionTitle title="Selected projects" subtitle="Full-stack web apps, frontend builds, and Flutter mobile projects." />
        <div className="project-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {filters.map((item) => (
              <motion.button
                key={item}
                type="button"
                className={activeFilter === item ? "filter-active" : ""}
                aria-pressed={activeFilter === item}
                onClick={() => selectFilter(item)}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              >
                {activeFilter === item && (
                  <motion.span
                    className="filter-indicator"
                    layoutId="project-filter-indicator"
                    transition={{ duration: shouldReduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                <span className="filter-label">{item}</span>
              </motion.button>
            ))}
          </div>
          {tech && (
            <button className="tech-filter" type="button" onClick={onClearTech} aria-label={`Remove filter: ${tech}`}>
              Built with {tech} <FiX aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="projects-grid" id="projects-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => (
              <motion.div
                className={`project-card-slot slot-${getCardSize(index, visibleProjects.length)}`}
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: 14, scale: 0.98 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.48,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard project={project} onOpen={() => setOpenId(project.id)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {projects.length > defaultProjectCount && (
          <div className="projects-more">
            <button
              className="button button-outline"
              type="button"
              onClick={() => setShowAll((current) => !current)}
              aria-expanded={showAll}
              aria-controls="projects-list"
            >
              {showAll ? "Show less" : "Show more"}
              <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              </motion.span>
            </button>
          </div>
        )}
      </div>
      {createPortal(
        <AnimatePresence>
          {openProject && (
            <ProjectModal project={openProject} onClose={closeProject} onStep={stepProject} canStep={projects.length > 1} />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
