import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import ProjectVisual from "./ProjectVisual.jsx";
import TechIcon from "./TechIcon.jsx";

function hasLink(url) {
  return Boolean(url?.trim() && url.trim() !== "#");
}

export function ProjectLinks({ project }) {
  const showLive = hasLink(project.liveUrl);
  const showGithub = hasLink(project.githubUrl);

  if (!showLive && !showGithub) return null;

  return (
    <div className="project-links">
      {showLive && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Live demo <FiArrowUpRight aria-hidden="true" />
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

export function TechStack({ technologies }) {
  return (
    <ul className="project-tech" aria-label="Technology stack">
      {technologies.map((technology) => (
        <li key={technology}><TechIcon technology={technology} /> {technology}</li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project, onOpen }) {
  return (
    <article
      className="project-card"
      onClick={(event) => {
        if (!event.target.closest("a, button")) onOpen();
      }}
    >
      <div className="project-card-media">
        <ProjectVisual project={project} />
      </div>
      <div className="project-content">
        <p className="project-meta">{project.category}, {project.year}</p>
        <h3 id={`project-${project.id}-title`}>
          <button className="project-title-button" type="button" onClick={onOpen} aria-haspopup="dialog">
            {project.title}{"\u00a0"}<FiArrowUpRight aria-hidden="true" />
          </button>
        </h3>
        <p>{project.shortDescription}</p>
        <TechStack technologies={project.techStack} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
