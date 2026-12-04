import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiHtml5,
  SiTailwindcss,
  SiGit,
  SiMongodb,
  SiExpress,
  SiDocker,
  SiMysql,
  SiPostgresql,
  SiCplusplus,
} from "react-icons/si";

import { FaCss3Alt, FaGithub } from "react-icons/fa";

interface TechnologyIconProps {
  technology: string;
  name?: string;
  className?: string;
}

const icons: Record<string, React.ReactNode> = {
  react: <SiReact className="text-cyan-400" />,
  javascript: <SiJavascript className="text-yellow-400" />,
  typescript: <SiTypescript className="text-blue-500" />,
  nextjs: <SiNextdotjs className="text-foreground" />,
  "node-js": <SiNodedotjs className="text-green-500" />,
  nodejs: <SiNodedotjs className="text-green-500" />,
  cpp: <SiCplusplus className="text-blue-500" />,
  python: <SiPython className="text-blue-500" />,
  html: <SiHtml5 className="text-orange-500" />,
  css: <FaCss3Alt className="text-blue-500" />,
  tailwindcss: <SiTailwindcss className="text-cyan-400" />,
  git: <SiGit className="text-orange-600" />,
  github: <FaGithub className="text-foreground" />,
  mongodb: <SiMongodb className="text-green-500" />,
  express: <SiExpress className="text-foreground" />,
  docker: <SiDocker className="text-blue-500" />,
  mysql: <SiMysql className="text-blue-500" />,
  postgresql: <SiPostgresql className="text-blue-400" />,
};

export default function TechnologyIcon({
  technology,
  name,
  className = "",
}: TechnologyIconProps) {
  const slug = technology.toLowerCase();

  return (
    <div
      className={`flex items-center justify-center text-2xl ${className}`}
    >
      {icons[slug] ?? (
        <span className="text-sm font-bold text-emerald-500">
          {(name ?? technology).charAt(0)}
        </span>
      )}
    </div>
  );
}