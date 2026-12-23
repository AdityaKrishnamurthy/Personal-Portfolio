import { homeProfileImage } from "@utils/utils";

export type SocialIconKey =
  | "twitter"
  | "linkedin"
  | "github"
  | "instagram"
  | "leetcode"
  | "monkeytype"
  | "discord"
  | "mail";

export type StatIconKey = "code" | "users" | "coffee" | "award";

const UNIFIED_BIO =
  "A Tech Enthusiast studying Computer Science (AIML) at Jain University - interested in AI, building full-stack applications, and creating intelligent software.";

const siteConfig = {
  person: {
    name: "Aditya K",
    profileImage: homeProfileImage,
    email: "adityakm2026@gmail.com",
    location: "Based in Bengaluru, India",
    availability: "Open to new opportunities",
  },

  socialLinks: [
    {
      title: "LinkedIn",
      icon: "linkedin" as SocialIconKey,
      url: "https://www.linkedin.com/in/adityak11",
      featured: true,
    },
    {
      title: "Github",
      icon: "github" as SocialIconKey,
      url: "https://github.com/AdityaKrishnamurthy",
      featured: true,
    },
    {
      title: "Twitter",
      icon: "twitter" as SocialIconKey,
      url: "https://x.com/CrescendoFluffy",
      featured: true,
    },
    {
      title: "Discord",
      icon: "discord" as SocialIconKey,
      url: "https://discord.com/users/667330592114868225",
      featured: true,
    },
    {
      title: "LeetCode",
      icon: "leetcode" as SocialIconKey,
      url: "https://leetcode.com/u/AdityaK61/",
      featured: false,
    },
    {
      title: "Monkeytype",
      icon: "monkeytype" as SocialIconKey,
      url: "https://monkeytype.com/profile/CrescendoFluffy",
      featured: false,
    },
    {
      title: "Mail",
      icon: "mail" as SocialIconKey,
      url: "mailto:adityakm2026@gmail.com",
      featured: false,
    },
  ],

  home: {
    hero: {
      availabilityBadge: "Building Something Amazing",
      greeting: "Hi, I'm",
      nameHighlight: "Aditya K",
      rolePrefix: "Computer Science Student (AIML) at",
      companyName: "Jain University",
      companyUrl: "https://www.jainuniversity.ac.in",
      roleSuffix: "I study Computer Science (AI & ML) at Jain University and enjoy building full-stack applications. I work with React, Python, and Java on projects ranging from collaborative tools to AI workflows and interactive dashboards.",
      primaryCta: {
        label: "View Resume",
        url: "https://drive.google.com/drive/folders/1eFGILaO9bsE5mEp-7IabAaIT5CqjUGxU?usp=sharing",
      },
      secondaryCta: {
        label: "Get in Touch",
        url: "#contact",
      },
      socialLabel: "Connect:",
      experienceBadge: {
        value: "CSE(AIML)",
        title: "Engineering",
        description: "Jain University",
      },
    },

    stats: [
      {
        icon: "code" as StatIconKey,
        value: "10+",
        label: "Projects Completed",
        description: "Web & AI Applications",
      },
      {
        icon: "users" as StatIconKey,
        value: "2027",
        label: "Graduation Year",
        description: "B.Tech CSE (AIML)",
      },
      {
        icon: "coffee" as StatIconKey,
        value: "7.5",
        label: "CGPA",
        description: "Jain University",
      },
      {
        icon: "award" as StatIconKey,
        value: "94%",
        label: "Model Accuracy",
        description: "Deepfake Detection",
      },
    ],

    skillsSection: {
      eyebrow: "Technical Expertise",
      title: "Skills & Technologies",
      description:
        "A comprehensive toolkit of modern technologies I work with to build exceptional digital experiences",
    },

    epigraphsSection: {
      eyebrow: "Collected Thoughts",
      title: "Epigraphs",
      description:
        "Quotes, Passages from people, books and media that left a mark",
      ctaLabel: "View All",
    },
  },

  contact: {
    eyebrow: "Let's Work Together",
    title: "Get in Touch",
    description:
      "Open to new opportunities, collaborations, or just a friendly chat.",
    email: {
      title: "Email",
      responseTime: "Response within 24 hours",
    },
    location: {
      title: "Location",
      value: "Based in Bengaluru, India",
    },
    availability: {
      title: "Availability",
      value: "Remote / On-site — Open to opportunities",
    },
    socialTitle: "Connect",
    servicesTitle: "Services",
    services: [
      "Web Development",
      "Full-Stack Apps",
      "Machine Learning",
      "API Integration",
    ],
    privacyNote:
      "Your information is safe and will never be shared with third parties.",
  },

  footer: {
    description: UNIFIED_BIO,
  },
} as const;

export const featuredSocialLinks = siteConfig.socialLinks.filter(
  (socialLink) => socialLink.featured,
);

export default siteConfig;
