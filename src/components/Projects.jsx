import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio } from "../data/portfolio.js";
import SectionTitle from "./SectionTitle.jsx";
import ProjectCard from "./ProjectCard.jsx";

const filters = ["All", "Full-Stack", "Frontend", "Mobile"];
const defaultProjectCount = 6;

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const projects = useMemo(
    () => filter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.category === filter),
    [filter],
  );
  const visibleProjects = showAll ? projects : projects.slice(0, defaultProjectCount);

  function selectFilter(category) {
    setFilter(category);
    setShowAll(false);
  }

  return (
    <section className="section section-projects" id="projects">
      <div className="content-width">
        <SectionTitle eyebrow="Work" title="Selected projects." subtitle="Full-stack web apps, frontend builds, and Flutter mobile projects." number="02" />
        <div className="project-toolbar">
          <p><span>{String(projects.length).padStart(2, "0")}</span> projects</p>
          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {filters.map((item) => (
              <motion.button
                key={item}
                type="button"
                className={filter === item ? "filter-active" : ""}
                aria-pressed={filter === item}
                onClick={() => selectFilter(item)}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              >
                {filter === item && (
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
        </div>
        <div className="projects-grid" id="projects-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => (
              <motion.div
                className={`project-card-slot${project.featured ? " project-card-slot-featured" : ""}`}
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.99 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.34,
                  delay: shouldReduceMotion ? 0 : index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {projects.length > defaultProjectCount && (
          <div className="projects-more">
            <button
              className="button button-quiet"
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
    </section>
  );
}
