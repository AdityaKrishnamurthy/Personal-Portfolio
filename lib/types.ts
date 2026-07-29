import { IconType } from "react-icons/lib";
import React from "react";

/* Custom Animated Components types */
export type AnimatedTAGProps = {
  variants: import("framer-motion").Variants;
  className?: string;
  children: React.ReactNode;
  infinity?: boolean;
};

export type ProjectType = {
  id: string;
  name: string;
  coverImage: string;
  description: string;
  githubURL: string;
  previewURL?: string | null;
  tools?: string[];
  pinned?: boolean;
};

export type SkillType = {
  name: string;
  Icon: IconType;
  level?: number; // Proficiency level 1-100
  category?: string; // Frontend, Backend, Database, etc.
};

export type CertificateType = {
  id: string;
  title: string;
  issuedDate: string;
  orgName: string;
  orgLogo: string;
  url: string;
  pinned: boolean;
  author?: string;
};

export type SocialPlatform = {
  title: string;
  Icon: IconType;
  url: string;
};

export type UtilityType = {
  title: string;
  data: {
    name: string;
    description: string;
    Icon: IconType | JSX.Element;
    link: string;
  }[];
};

export type Utilities = {
  title: string;
  description: string;
  lastUpdate: string;
  data: UtilityType[];
};

export type TableOfContents = {
  level: number;
  id: string;
  heading: string;
};

export type FormInput = {
  to_name: string;
  first_name: string;
  last_name: string;
  email: string;
  subject: string;
  message: string;
};

export type GithubRepo = {
  stargazers_count: number;
  fork: boolean;
  forks_count: number;
};

export type PageData = {
  title: string;
  description: string;
  image: string;
  keywords: string;
};

export type PageMeta = {
  home: PageData;
  stats: PageData;
  utilities: PageData;
  certificates: PageData;
  projects: PageData;
  privacy: PageData;
};

