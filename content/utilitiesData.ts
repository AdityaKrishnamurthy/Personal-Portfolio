import {
  SiWindows,
  SiBitwarden,
  SiWindowsterminal,
  SiLinux,
  SiGit,
  SiGithub,
  SiBun,
  SiVisualstudiocode,
  SiDocker,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiFigma,
  SiCanva,
  SiAdobephotoshop,
  SiObsstudio,
  SiNotion,
  SiObsidian,
  SiGooglechrome,
  SiFirefox,
  SiDiscord,
  SiSlack,
  SiTelegram,
  SiWhatsapp,
  SiGooglemeet,
  SiZoom,
  SiOpenai,
} from "react-icons/si";
import { BsCommand, BsTerminalFill, BsShieldLock, BsCpuFill, BsCodeSquare, BsRobot, BsCheck2Square, BsSearch, BsPlayCircleFill } from "react-icons/bs";
import { FiShare2 } from "react-icons/fi";
import SVG from "@components/SVG";
import { Utilities } from "@lib/types";

const utilities: Utilities = {
  title: "Utilities",
  description:
    "The tools, apps, and services I use for development, design, productivity, and AI workflows on Windows. This list is always evolving.",
  lastUpdate: "August 01, 2026",
  data: [
    {
      title: "System & OS",
      data: [
        {
          name: "Windows",
          description: "Primary operating system",
          Icon: SiWindows,
          link: "https://www.microsoft.com/windows",
        },
        {
          name: "Raycast",
          description: "Spotlight replacement & launcher",
          Icon: BsCommand,
          link: "https://www.raycast.com/",
        },
        {
          name: "Bitwarden",
          description: "Open-source password manager",
          Icon: SiBitwarden,
          link: "https://bitwarden.com/",
        },
        {
          name: "mpv",
          description: "Free, open-source media player",
          Icon: BsPlayCircleFill,
          link: "https://mpv.io/",
        },
        {
          name: "Blip",
          description: "Peer-to-peer fast file transfer",
          Icon: FiShare2,
          link: "https://blip.net/",
        },
        {
          name: "LocalSend",
          description: "Open source and cross-platform file sharing for everyone",
          Icon: FiShare2,
          link: "https://localsend.org/",
        },
        {
          name: "ShareX",
          description: "Screen capture, file sharing & productivity tool",
          Icon: SVG.ShareX,
          link: "https://getsharex.com/",
        },
      ],
    },

    {
      title: "Terminal & CLI",
      data: [
        {
          name: "Windows Terminal",
          description: "Modern & feature-rich terminal emulator",
          Icon: SiWindowsterminal,
          link: "https://github.com/microsoft/terminal",
        },
        {
          name: "Oh My Posh",
          description: "The most customizable prompt engine for any shell",
          Icon: SVG.OhMyPosh,
          link: "https://ohmyposh.dev/",
        },
        {
          name: "Git",
          description: "Distributed version control system",
          Icon: SiGit,
          link: "https://git-scm.com/",
        },
        {
          name: "GitHub CLI",
          description: "GitHub from the command line",
          Icon: SiGithub,
          link: "https://cli.github.com/",
        },
        {
          name: "WSL",
          description: "Windows Subsystem for Linux environment",
          Icon: SiLinux,
          link: "https://learn.microsoft.com/en-us/windows/wsl/",
        },
      ],
    },

    {
      title: "AI Models & Assistants",
      data: [
        {
          name: "ChatGPT",
          description: "Conversational AI model & assistant",
          Icon: SiOpenai,
          link: "https://chatgpt.com/",
        },
        {
          name: "Claude",
          description: "Next-gen AI assistant by Anthropic",
          Icon: BsCpuFill,
          link: "https://claude.ai/",
        },
        {
          name: "Gemini",
          description: "Google's multimodal AI model",
          Icon: BsCpuFill,
          link: "https://gemini.google.com/",
        },
        {
          name: "Perplexity",
          description: "AI-powered search & answer engine",
          Icon: BsSearch,
          link: "https://www.perplexity.ai/",
        },
        {
          name: "DeepSeek",
          description: "Advanced AI reasoning engine",
          Icon: BsRobot,
          link: "https://www.deepseek.com/",
        },
      ],
    },

    {
      title: "Agentic Code Tools",
      data: [
        {
          name: "Codex",
          description: "AI code generation & execution engine",
          Icon: SiOpenai,
          link: "https://openai.com/codex",
        },
        {
          name: "Claude Code",
          description: "Terminal-native AI agentic coder",
          Icon: BsTerminalFill,
          link: "https://claude.ai/",
        },
        {
          name: "Antigravity",
          description: "Agentic AI coding assistant platform",
          Icon: BsCodeSquare,
          link: "https://antigravity.google/",
        },
        {
          name: "OpenCode",
          description: "Open-source agentic code workspace",
          Icon: BsCodeSquare,
          link: "https://opencode.ai/",
        },
        {
          name: "Cursor",
          description: "The AI-first code editor",
          Icon: BsCodeSquare,
          link: "https://cursor.com/",
        },
      ],
    },

    {
      title: "Development",
      data: [
        {
          name: "VSCode",
          description: "Primary code editor & IDE",
          Icon: SiVisualstudiocode,
          link: "https://code.visualstudio.com/",
        },
        {
          name: "Zed",
          description: "Minimal code editor crafted for speed and collaboration",
          Icon: SVG.Zed,
          link: "https://zed.dev/",
        },
        {
          name: "React.js",
          description: "Library for building user interfaces",
          Icon: SiReact,
          link: "https://react.dev/",
        },
        {
          name: "Next.js",
          description: "The React framework for the web",
          Icon: SiNextdotjs,
          link: "https://nextjs.org/",
        },
        {
          name: "Node.js",
          description: "JavaScript runtime environment",
          Icon: SiNodedotjs,
          link: "https://nodejs.org/",
        },
        {
          name: "Bun",
          description: "Fast all-in-one JavaScript runtime & toolkit",
          Icon: SiBun,
          link: "https://bun.com/",
        },
        {
          name: "Docker",
          description: "Containerisation platform",
          Icon: SiDocker,
          link: "https://www.docker.com/",
        },
      ],
    },

    {
      title: "Design & Creativity",
      data: [
        {
          name: "Figma",
          description: "Collaborative UI design tool",
          Icon: SiFigma,
          link: "https://www.figma.com/",
        },
        {
          name: "Canva",
          description: "Quick graphics & social media design",
          Icon: SiCanva,
          link: "https://www.canva.com/",
        },
        {
          name: "Adobe Photoshop",
          description: "Professional image editing software",
          Icon: SiAdobephotoshop,
          link: "https://www.adobe.com/products/photoshop.html",
        },
        {
          name: "OBS Studio",
          description: "Screen recording & live streaming",
          Icon: SiObsstudio,
          link: "https://obsproject.com/",
        },
      ],
    },

    {
      title: "Productivity",
      data: [
        {
          name: "Notion",
          description: "All-in-one workspace for notes & docs",
          Icon: SiNotion,
          link: "https://www.notion.so/",
        },
        {
          name: "Obsidian",
          description: "Local-first Markdown knowledge base",
          Icon: SiObsidian,
          link: "https://obsidian.md/",
        },
        {
          name: "TickTick",
          description: "Task management & to-do list",
          Icon: BsCheck2Square,
          link: "https://ticktick.com/",
        },
        {
          name: "Raindrop.io",
          description: "Bookmark & read-later manager",
          Icon: SVG.RainDrop,
          link: "https://raindrop.io/",
        },
      ],
    },

    {
      title: "Browsers",
      data: [
        {
          name: "Helium",
          description: "Primary - Chromium based Privacy first browser",
          Icon: BsShieldLock,
          link: "https://helium.computer/",
        },
        {
          name: "Chrome",
          description: "Secondary browser for testing",
          Icon: SiGooglechrome,
          link: "https://www.google.com/chrome/",
        },
        {
          name: "Zen",
          description: "Firefox based privacy focused and feature rich browser",
          Icon: SiFirefox,
          link: "https://zen-browser.app/",
        },
        {
          name: "Firefox Developer Edition",
          description: "Fast, open-source web browser for developers",
          Icon: SiFirefox,
          link: "https://www.mozilla.org/firefox/developer/",
        },
      ],
    },

    {
      title: "Communication",
      data: [
        {
          name: "Discord",
          description: "Developer communities & chat",
          Icon: SiDiscord,
          link: "https://discord.com/",
        },
        {
          name: "Slack",
          description: "Team messaging & collaboration",
          Icon: SiSlack,
          link: "https://slack.com/",
        },
        {
          name: "WhatsApp",
          description: "Messaging & voice/video calling",
          Icon: SiWhatsapp,
          link: "https://www.whatsapp.com/",
        },
        {
          name: "Telegram",
          description: "Fast & private messaging",
          Icon: SiTelegram,
          link: "https://telegram.org/",
        },
        {
          name: "Google Meet",
          description: "Enterprise video conferencing",
          Icon: SiGooglemeet,
          link: "https://meet.google.com/",
        },
        {
          name: "Zoom",
          description: "Video meetings & webinars",
          Icon: SiZoom,
          link: "https://zoom.us/",
        },
      ],
    },
  ],
};

export default utilities;
