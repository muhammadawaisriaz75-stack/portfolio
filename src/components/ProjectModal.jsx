import { useEffect, useRef } from "react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectLinks, TechStack } from "./ProjectCard.jsx";
import ProjectVisual from "./ProjectVisual.jsx";

export default function ProjectModal({ project, onClose, onStep, canStep }) {
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const projectIdRef = useRef(project.id);

  useEffect(() => {
    projectIdRef.current = project.id;
    dialogRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.querySelector(`#project-${projectIdRef.current}-title button`)?.focus();
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (canStep && event.key === "ArrowRight") onStep(1);
      if (canStep && event.key === "ArrowLeft") onStep(-1);
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current.querySelectorAll("button, a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const outside = !dialogRef.current.contains(document.activeElement);
      if (event.shiftKey && (outside || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (outside || document.activeElement === last)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [canStep, onClose, onStep]);

  return (
    <motion.div
      className="modal-backdrop"
      data-lenis-prevent
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        ref={dialogRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        tabIndex={-1}
        initial={shouldReduceMotion ? false : { y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button ref={closeButtonRef} className="modal-close icon-button" type="button" onClick={onClose} aria-label="Close project details">
          <FiX aria-hidden="true" />
        </button>
        <ProjectVisual key={project.id} project={project} large />
        <div className="modal-copy">
          <p className="project-meta">{project.category}, {project.year}</p>
          <h2 id="project-dialog-title" aria-live="polite">{project.title}</h2>
          <p>{project.description}</p>
          <h3>Challenge solved</h3>
          <p>{project.challenge}</p>
          <h3>Key features</h3>
          <ul className="project-features">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <h3>Tech stack</h3>
          <TechStack technologies={project.techStack} />
          <ProjectLinks project={project} />
        </div>
        {canStep && (
          <div className="modal-nav">
            <button type="button" onClick={() => onStep(-1)}><FiArrowLeft aria-hidden="true" /> Previous</button>
            <button type="button" onClick={() => onStep(1)}>Next project <FiArrowRight aria-hidden="true" /></button>
          </div>
        )}
      </motion.section>
    </motion.div>
  );
}
