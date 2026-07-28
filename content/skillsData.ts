import { SkillType } from "@lib/types";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiPython,
  SiGit,
  SiGithub,
  SiMysql,
  SiMongodb,
  SiDocker,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiVisualstudiocode,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const skills: SkillType[] = [
  {
    name: "Java",
    Icon: FaJava,
    category: "Languages",
  },
  {
    name: "Python",
    Icon: SiPython,
    category: "Languages",
  },
  {
    name: "JavaScript",
    Icon: SiJavascript,
    category: "Languages",
  },
  {
    name: "HTML5",
    Icon: SiHtml5,
    category: "Frontend",
  },
  {
    name: "CSS3",
    Icon: SiCss3,
    category: "Frontend",
  },
  {
    name: "React.js",
    Icon: SiReact,
    category: "Frontend",
  },
  {
    name: "Next.js",
    Icon: SiNextdotjs,
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    Icon: SiTailwindcss,
    category: "Frontend",
  },
  {
    name: "Node.js",
    Icon: SiNodedotjs,
    category: "Backend",
  },
  {
    name: "Express.js",
    Icon: SiExpress,
    category: "Backend",
  },
  {
    name: "MongoDB",
    Icon: SiMongodb,
    category: "Database",
  },
  {
    name: "MySQL",
    Icon: SiMysql,
    category: "Database",
  },
  {
    name: "Docker",
    Icon: SiDocker,
    category: "Tools & Platforms",
  },
  {
    name: "Git",
    Icon: SiGit,
    category: "Tools & Platforms",
  },
  {
    name: "GitHub",
    Icon: SiGithub,
    category: "Tools & Platforms",
  },
  {
    name: "VS Code",
    Icon: SiVisualstudiocode,
    category: "Tools & Platforms",
  },
];

export default skills;
