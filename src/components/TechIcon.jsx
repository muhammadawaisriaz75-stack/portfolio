import {
  SiAngular, SiCloudflare, SiCss, SiDart, SiExpress, SiFirebase, SiFlutter, SiGit, SiGithub,
  SiGithubactions, SiHtml5, SiJavascript, SiJsonwebtokens, SiMongodb, SiMongoose, SiMysql, SiN8N,
  SiNetlify, SiNodedotjs, SiNpm, SiPostman, SiReact, SiSupabase, SiTailwindcss, SiVercel,
} from "react-icons/si";

const technologyIcons = {
  "Angular": SiAngular,
  "CI/CD Pipelines (GitHub Actions)": SiGithubactions,
  "Cloudflare": SiCloudflare,
  "CSS3": SiCss,
  "Dart": SiDart,
  "Express.js": SiExpress,
  "Firebase": SiFirebase,
  "Flutter": SiFlutter,
  "Git": SiGit,
  "GitHub": SiGithub,
  "HTML5": SiHtml5,
  "JavaScript": SiJavascript,
  "JavaScript (ES6+)": SiJavascript,
  "JWT": SiJsonwebtokens,
  "JWT Authentication": SiJsonwebtokens,
  "MongoDB": SiMongodb,
  "Mongoose": SiMongoose,
  "MySQL": SiMysql,
  "n8n Chatbots": SiN8N,
  "Netlify": SiNetlify,
  "Node.js": SiNodedotjs,
  "npm": SiNpm,
  "Postman": SiPostman,
  "React Hooks": SiReact,
  "React.js": SiReact,
  "Supabase": SiSupabase,
  "Tailwind CSS": SiTailwindcss,
  "Vercel": SiVercel,
};

// Skills without a brand mark (e.g. "MVC Architecture") render as text only.
export default function TechIcon({ technology }) {
  const Icon = technologyIcons[technology];
  return Icon ? <Icon aria-hidden="true" /> : null;
}
