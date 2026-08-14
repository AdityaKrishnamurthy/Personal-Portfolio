import { ProjectType, CertificateType } from "./types";

export const RESUME_CERTIFICATES: CertificateType[] = [
  {
    id: "communicating-with-confidence",
    title: "Communicating with Confidence",
    author: "Vinh Giang",
    issuedDate: "2025-11-24",
    orgName: "LinkedIn Learning",
    orgLogo: "/certificates/linkedin.png",
    url: "https://drive.google.com/file/d/1ejozDauTqoeLzZSaGC2p14iR-rq8XbJb/view?usp=sharing",
    pinned: true,
  },
  {
    id: "computer-networking-coursera",
    title: "Computer Networking",
    issuedDate: "2025-01-21",
    orgName: "Coursera — Illinois Tech",
    orgLogo: "/certificates/coursera-logo.png",
    url: "https://drive.google.com/file/d/1XWLbVrOEkHQfStJqelr2Lm5vuDoj2eOp/view?usp=sharing",
    pinned: true,
  },
  {
    id: "introduction-to-devops-coursera",
    title: "Introduction to DevOps",
    issuedDate: "2024-10-26",
    orgName: "Coursera — IBM",
    orgLogo: "/certificates/coursera-logo.png",
    url: "https://drive.google.com/file/d/1IPIy98S9XM8x2Nzvj1mXuMPtbpCjJ78M/view?usp=sharing",
    pinned: true,
  },
  {
    id: "java-sdp-ifacet-iitk",
    title: "Java — Student Development Program",
    issuedDate: "2024-02-09",
    orgName: "IFACET, E & ICT Academy — IIT Kanpur",
    orgLogo: "/certificates/java.png",
    url: "https://drive.google.com/file/d/1iYSn6RL3uDfHSZZHElRu79Dmd3q12JxD/view?usp=sharing",
    pinned: true,
  },
];

export const RESUME_PROJECTS: ProjectType[] = [
  {
    id: "zonetimes",
    name: "ZoneTimes — World Clock & Timezone Converter",
    coverImage: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=800&q=80",
    description:
      "Built a responsive world clock and timezone converter web app featuring city/IANA search, DD-MM-YYYY date conversion, and custom clock grid persistence using localStorage and native JavaScript Intl APIs.",
    githubURL: "https://github.com/AdityaKrishnamurthy/ZoneTimes",
    previewURL: "https://zonetimes.netlify.app",
    tools: ["HTML5", "CSS3", "JavaScript", "Intl API", "localStorage"],
    pinned: true,
  },
  {
    id: "multimodal-deepfake",
    name: "Multimodal Deepfake Detector",
    coverImage: "https://images.pexels.com/photos/18548430/pexels-photo-18548430.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Engineered a multimodal deepfake detector pairing an Xception visual branch and a CNN audio branch, fused via a cross-modal attention gate and trained on FakeAVCeleb plus 4,000 VoxCeleb2 videos. Achieved 94% accuracy and 0.981 ROC-AUC.",
    githubURL: "https://github.com/AdityaKrishnamurthy/Multimodal-Deepfake-Detector",
    previewURL: null,
    tools: ["Python", "PyTorch", "Xception", "CNN", "OpenCV"],
    pinned: true,
  },
  {
    id: "study-assistant",
    name: "Study Assistant — AI Flashcards & Quizzes",
    coverImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    description:
      "Architected an interactive learning app in Next.js (App Router) supporting 3 study modes: 3D Flashcards, Self-Retrieval Quizzes, and Concept Checklists. Engineered a 5-tier resilient AI fallback backend (Groq, Gemini, NVIDIA NIM).",
    githubURL: "https://github.com/AdityaKrishnamurthy/Study-Assistant",
    previewURL: null,
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Groq", "Gemini"],
    pinned: true,
  },
  {
    id: "gestara-ai",
    name: "Gestara AI — Indian Sign Language Interpreter",
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    description:
      "Developed an Indian Sign Language interpreter featuring real-time Sign-to-Text and Text-to-Sign translation powered by MediaPipe hand landmarkers, TensorFlow, and a Flask backend with gesture autocomplete.",
    githubURL: "https://github.com/AdityaKrishnamurthy/Gestara-AI",
    previewURL: null,
    tools: ["Python", "Flask", "MediaPipe", "TensorFlow", "OpenCV"],
    pinned: true,
  },
  {
    id: "devnovate",
    name: "Devnovate — MERN Stack Blogging Platform",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    description:
      "Collaborated in a 3-member team to build Devnovate, a MERN stack blogging platform supporting full CRUD operations, Markdown editing, SEO slug routing, user KPI analytics, dual-database engine, and admin moderation.",
    githubURL: "https://github.com/AdityaKrishnamurthy/Devnovate",
    previewURL: null,
    tools: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    pinned: true,
  },
];

export function getProjects() {
  return { projects: RESUME_PROJECTS, error: false };
}

export function getCertificates() {
  return { certificates: RESUME_CERTIFICATES, error: false };
}
