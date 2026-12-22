import { FiCloud, FiCode, FiCpu } from "react-icons/fi";
import {
  SiCss,
  SiDart,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiSupabase,
  SiTailwindcss,
} from "react-icons/si";

const technologyIcons = {
  "AI Integration": FiCpu,
  "CSS3": SiCss,
  "Dart": SiDart,
  "Express.js": SiExpress,
  "Firebase": SiFirebase,
  "Flutter": SiFlutter,
  "HTML5": SiHtml5,
  "JavaScript": SiJavascript,
  "JWT": SiJsonwebtokens,
  "MongoDB": SiMongodb,
  "Node.js": SiNodedotjs,
  "React.js": SiReact,
  "Supabase": SiSupabase,
  "Tailwind CSS": SiTailwindcss,
  "WeatherAPI": FiCloud,
};

export default function ProjectTechBadge({ technology }) {
  const Icon = technologyIcons[technology] ?? FiCode;

  return (
    <span className="project-tech-badge">
      <Icon aria-hidden="true" />
      {technology}
    </span>
  );
}
