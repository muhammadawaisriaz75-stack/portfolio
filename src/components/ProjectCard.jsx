import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowUpRight, FiGithub, FiX } from "react-icons/fi";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ProjectTechBadge from "./ProjectTechBadge.jsx";
import ProjectVisual from "./ProjectVisual.jsx";

function hasLink(url) {
  return Boolean(url?.trim() && url.trim() !== "#");
}

function ProjectLinks({ project }) {
  const showLive = hasLink(project.liveUrl);
  const showGithub = hasLink(project.githubUrl);

  if (!showLive && !showGithub) return null;

  return (
    <div className="project-links">
      {showLive && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Live Demo <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
      {showGithub && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" /> GitHub
        </a>
      )}
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const projectTitleId = `project-${project.id}-title`;

  useEffect(() => {
    if (!detailsOpen) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setDetailsOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll(
        'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (triggerRef.current?.isConnected) {
        triggerRef.current.focus();
      } else if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [detailsOpen]);

  function openDetails(event) {
    triggerRef.current = event.currentTarget.closest("article");
    setDetailsOpen(true);
  }

  function handleCardKeyDown(event) {
    if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    triggerRef.current = event.currentTarget;
    setDetailsOpen(true);
  }

  return (
    <motion.article
      className="project-card"
      tabIndex={0}
      aria-labelledby={projectTitleId}
      onClick={(event) => {
        if (!event.target.closest("a, button")) openDetails(event);
      }}
      onKeyDown={handleCardKeyDown}
    >
      <div className="project-card-media">
        <button
          className="project-open"
          type="button"
          onClick={openDetails}
          aria-label={`View details for ${project.title}`}
          aria-haspopup="dialog"
        >
          <ProjectVisual project={project} />
        </button>
        {project.featured && <span className="project-featured-ribbon">Featured</span>}
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-year">{project.year}</span>
        </div>
        <button className="project-title-button" type="button" onClick={openDetails}>
          <h3 id={projectTitleId}>{project.title}</h3>
          <FiArrowUpRight aria-hidden="true" />
        </button>
        <p>{project.shortDescription}</p>
        <p className="project-challenge">
          <span>Challenge solved</span>
          {project.challenge}
        </p>
        <div className="project-tech" aria-label="Technology stack">
          {project.techStack.map((technology) => (
            <ProjectTechBadge key={technology} technology={technology} />
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {detailsOpen && (
            <motion.div
              className="modal-backdrop"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
              onClick={(event) => event.stopPropagation()}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setDetailsOpen(false);
              }}
            >
              <motion.section
                ref={dialogRef}
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${projectTitleId}-dialog`}
                tabIndex={-1}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.975 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.99 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  ref={closeButtonRef}
                  className="modal-close icon-button"
                  type="button"
                  onClick={() => setDetailsOpen(false)}
                  aria-label="Close project details"
                >
                  <FiX aria-hidden="true" />
                </button>
                <ProjectVisual project={project} large />
                <div className="modal-copy">
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <h2 id={`${projectTitleId}-dialog`}>{project.title}</h2>
                  <p>{project.description}</p>
                  <h3>Key features</h3>
                  <ul className="project-features">
                    {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <h3>Tech stack</h3>
                  <div className="project-tech" aria-label="Technology stack">
                    {project.techStack.map((technology) => (
                      <ProjectTechBadge key={technology} technology={technology} />
                    ))}
                  </div>
                  <ProjectLinks project={project} />
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </motion.article>
  );
}
