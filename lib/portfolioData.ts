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

export const PROJECTS: ProjectType[] = [
  {
    "id": "teamflow",
    "name": "TeamFlow",
    "coverImage": "/projects/teamflow.webp",
    "description": "A collaborative Kanban board with drag-and-drop tasks, role-based access, and live updates. Version checks surface conflicts when teammates edit the same card.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/TeamFlow",
    "previewURL": "https://teamflow-ecru-phi.vercel.app/",
    "tools": [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Redis"
    ],
    "pinned": true
  },
  {
    "id": "stillroom",
    "name": "Stillroom",
    "coverImage": "/projects/stillroom.webp",
    "description": "A home goods storefront with a searchable catalog, cart, simulated checkout, order tracking, and an admin dashboard for inventory and fulfillment.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Java-fullstack-ecommerce",
    "previewURL": "https://stillroom-store.vercel.app/",
    "tools": [
      "Java",
      "Spring Boot",
      "React",
      "MongoDB"
    ],
    "pinned": true
  },
  {
    "id": "credit-risk",
    "name": "Credit Risk",
    "coverImage": "/projects/credit-risk.webp",
    "description": "A calibrated credit-default model with DuckDB features and SHAP explanations. Explore synthetic applicants and compare approval thresholds in Streamlit.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Credit-Risk",
    "previewURL": "https://adityak-credit-risk.streamlit.app/",
    "tools": [
      "Python",
      "DuckDB",
      "LightGBM",
      "Streamlit"
    ],
    "pinned": true
  },
  {
    "id": "wayfarer",
    "name": "Wayfarer",
    "coverImage": "/projects/wayfarer.webp",
    "description": "A travel planner that turns a plain-language brief into an itinerary and itemized budget, using live Google Flights and Hotels listings through SerpApi.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Wayfarer",
    "previewURL": "https://wayfarer-swart-iota.vercel.app/",
    "tools": [
      "React",
      "FastAPI",
      "Groq",
      "SerpApi"
    ],
    "pinned": true
  },
  {
    "id": "reach-inbox",
    "name": "Reach-Inbox",
    "coverImage": "/projects/reach-inbox.webp",
    "description": "An email scheduler with CSV recipient import, Google sign-in, sender quotas, and restart-safe job scheduling. The hosted worker sends through Resend.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Reach-Inbox",
    "previewURL": "https://reach-inbox-lilac-one.vercel.app/",
    "tools": [
      "Next.js",
      "Express",
      "PostgreSQL",
      "BullMQ",
      "Redis"
    ],
    "pinned": true
  },
  {
    "id": "claimchain",
    "name": "ClaimChain",
    "coverImage": "/projects/claimchain.webp",
    "description": "Extracts checkable claims from articles, finds Wikipedia sources, and returns verdicts with verbatim excerpts readers can verify.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/ClaimChain",
    "previewURL": "https://claim-chain-ashen.vercel.app/",
    "tools": [
      "Next.js",
      "TypeScript",
      "Groq",
      "Wikipedia API"
    ],
    "pinned": false
  },
  {
    "id": "interviewiq",
    "name": "InterviewIQ",
    "coverImage": "/projects/interviewiq.webp",
    "description": "An interview simulator that adapts questions to a resume and job description, supports voice answers, and retests areas that need practice.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/InterviewIQ",
    "previewURL": "https://interviewiq-yb5d.onrender.com/",
    "tools": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "pinned": false
  },
  {
    "id": "competitor-autopsy",
    "name": "Competitor Autopsy",
    "coverImage": "/projects/competitor-autopsy.webp",
    "description": "Compares competing products using quotes verified against fetched pages. Browse a cited comparison matrix and export a Markdown report.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Competitor-Autopsy",
    "previewURL": "https://competitor-autopsy.onrender.com/",
    "tools": [
      "TypeScript",
      "React",
      "Express",
      "Groq"
    ],
    "pinned": false
  },
  {
    "id": "intrusion-detection",
    "name": "Network Intrusion Detection",
    "coverImage": "/projects/intrusion-detection.webp",
    "description": "A Kafka pipeline for scoring network flows with Isolation Forest. The hosted Streamlit replay visualizes flagged traffic and throughput on sample data.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/RealTime-Intrusion-Detection",
    "previewURL": "https://realtime-intrusion-detection.streamlit.app/",
    "tools": [
      "Python",
      "Kafka",
      "scikit-learn",
      "Streamlit"
    ],
    "pinned": false
  },
  {
    "id": "recoverx",
    "name": "RecoverX",
    "coverImage": "/projects/recoverx.webp",
    "description": "A Razorpay Buildathon prototype that diagnoses failed payments and abandoned checkouts, runs bounded recovery workflows, and records decisions in an audit trail.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/RecoverX",
    "previewURL": "https://recoverx-ebon.vercel.app/",
    "tools": [
      "Next.js",
      "Inngest",
      "Prisma",
      "Turso"
    ],
    "pinned": false
  },
  {
    "id": "multimodal-deepfake",
    "name": "Multimodal Deepfake Detector",
    "coverImage": "/projects/multimodal-deepfake.jpg",
    "description": "A university team project that combines video and audio classifiers with cross-modal attention. Reached 94% accuracy on 2,846 samples from unseen identities.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Multimodal-deepfake-detector",
    "previewURL": null,
    "tools": [
      "Python",
      "TensorFlow",
      "Xception",
      "OpenCV"
    ],
    "pinned": false
  },
  {
    "id": "multi-agent-debate",
    "name": "Multi-Agent Debate",
    "coverImage": "/projects/multi-agent-debate.webp",
    "description": "AI advocates argue opposing sides while a critic audits claims and a judge issues a verdict. Arguments stream into the browser round by round.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Multi-Agent-Debate",
    "previewURL": "https://multi-agent-debate-eta.vercel.app/",
    "tools": [
      "Next.js",
      "FastAPI",
      "Python",
      "PostgreSQL"
    ],
    "pinned": false
  },
  {
    "id": "agent-ledger",
    "name": "Agent Ledger",
    "coverImage": "/projects/agent-ledger.webp",
    "description": "A desktop utility that reads local coding-agent logs and tallies sessions, tokens, and estimated API cost.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/AgentLedger",
    "previewURL": null,
    "tools": [
      "Rust",
      "Desktop"
    ],
    "pinned": false
  },
  {
    "id": "study-assistant",
    "name": "Study Assistant",
    "coverImage": "/projects/study-assistant.jpg",
    "description": "Turns study material into flashcards, self-retrieval quizzes, and concept checklists, with session persistence and missed-question review.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Study-Assistant",
    "previewURL": "https://study-assistant-murex.vercel.app/",
    "tools": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Groq"
    ],
    "pinned": false
  },
  {
    "id": "gestara-ai",
    "name": "Gestara AI",
    "coverImage": "/projects/gestara-ai.jpg",
    "description": "An Indian Sign Language project that recognizes gestures from camera input and converts text into animated signs.",
    "githubURL": "https://github.com/AdityaKrishnamurthy/Gestara-AI",
    "previewURL": null,
    "tools": [
      "Python",
      "Flask",
      "MediaPipe",
      "TensorFlow"
    ],
    "pinned": false
  }
];

export function getProjects() {
  return { projects: PROJECTS, error: false };
}

export function getCertificates() {
  return { certificates: RESUME_CERTIFICATES, error: false };
}
