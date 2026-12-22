import { useEffect, useState } from "react";
import { FiImage } from "react-icons/fi";

function ProjectImage({ image, large }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!image);

  useEffect(() => {
    setLoaded(false);
    setFailed(!image);
  }, [image]);

  return (
    <div className={`project-image-stage ${loaded ? "image-loaded" : ""} ${failed ? "image-failed" : ""}`} aria-hidden="true">
      <div className="project-image-placeholder">
        <FiImage />
      </div>
      {!failed && image && (
        <img
          src={image}
          alt=""
          loading={large ? "eager" : "lazy"}
          fetchPriority={large ? "high" : undefined}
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
      <div className={`${visualClass} project-visual-mobile`} role="img" aria-label={`${project.title} app preview`}>
        <div className="project-phone-frame">
          <div className="project-phone-earpiece" />
          <div className="project-phone-screen">
            <ProjectImage image={project.image} large={large} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={visualClass} role="img" aria-label={`${project.title} project preview`}>
      <ProjectImage image={project.image} large={large} />
    </div>
  );
}
