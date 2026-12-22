import { useEffect, useState } from "react";
import { FiImage } from "react-icons/fi";

function ProjectImage({ project, large }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!project.image);

  useEffect(() => {
    setLoaded(false);
    setFailed(!project.image);
  }, [project.image]);

  return (
    <div className={`project-image-stage ${loaded ? "image-loaded" : ""} ${failed ? "image-failed" : ""}`}>
      <div className="project-image-placeholder" aria-hidden="true">
        <FiImage aria-hidden="true" />
      </div>
      {!failed && project.image && (
        <img
          src={project.image}
          alt={`${project.title} ${project.category === "Mobile" ? "app" : "project"} preview`}
          width={project.category === "Mobile" ? "430" : "1200"}
          height={project.category === "Mobile" ? "850" : "680"}
          loading={large ? "eager" : "lazy"}
          fetchPriority={large ? "high" : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function ProjectVisual({ project, large = false }) {
  const visualClass = `project-visual project-visual-${project.id} ${large ? "project-visual-large" : ""}`;

  if (project.category === "Mobile") {
    return (
      <div className={`${visualClass} project-visual-mobile`}>
        <div className="project-phone-frame">
          <div className="project-phone-earpiece" />
          <div className="project-phone-screen">
            <ProjectImage project={project} large={large} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={visualClass}>
      <ProjectImage project={project} large={large} />
    </div>
  );
}
