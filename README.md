# Portfolio — Aditya K

A modern, high-performance personal portfolio website built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion. Built for scalability, fast loading speeds, and responsive interaction.

---

## Overview

This repository contains the source code for the personal portfolio of **Aditya K**, a Computer Science student specializing in Artificial Intelligence and Machine Learning (AI/ML) at Jain University. The application highlights technical skills, selected full-stack & AI projects, verified certificates, workstation setup, and live statistics aggregated from third-party developer platforms.

---

## Tech Stack

- **Framework**: Next.js 13 (Pages Router, SSG & ISR)
- **Language**: TypeScript 4
- **Styling & UI**: Tailwind CSS, Custom Utility Classes
- **Animations**: Framer Motion (Page transitions, scroll animations, micro-interactions)
- **Icons**: React Icons (Feather, FontAwesome, Simple Icons)
- **State & Context**: React Dark Mode Context API
- **PWA & Performance**: `next-pwa`, `nprogress`

---

## External APIs & Integrations

The application aggregates real-time metrics and services through serverless API routes and client integrations:

### 1. GitHub REST & GraphQL API
- **Route**: `pages/api/stats/github.ts`
- **Details**: Queries GitHub's public API to retrieve total repositories, accumulated stars, commit contributions, and user profile data for handle `@AdityaKrishnamurthy`.
- **UI Integration**: Powers the dynamic stats cards and `react-github-calendar` activity graph on the stats dashboard.

### 2. Monkeytype Public API
- **Route**: `pages/api/stats/monkeytype.ts`
- **Details**: Fetches live typing statistics from `https://api.monkeytype.com/users/CrescendoFluffy/profile`.
- **Metrics Displayed**: Highest WPM, 60-second typing test speeds, accuracy percentages, completed tests count, and typing consistency.

### 3. LeetCode Statistics API
- **Route**: `pages/api/stats/leetcode.ts`
- **Details**: Interrogates LeetCode's public GraphQL statistics service for handle `AdityaK61`.
- **Metrics Displayed**: Solved problem counts broken down by difficulty level (Easy, Medium, Hard), total submissions, global ranking, and contest rating.

### 4. EmailJS Client Integration
- **Component**: `components/Contact/ContactForm.tsx`
- **Details**: Leverages `@emailjs/browser` to send contact messages directly to email without requiring a full dedicated backend server.
- **Environment Keys**: Managed via `NEXT_PUBLIC_YOUR_SERVICE_ID`, `NEXT_PUBLIC_YOUR_TEMPLATE_ID`, and `NEXT_PUBLIC_YOUR_USER_ID`.

### 5. Google Drive Certificate Hosting
- **Data File**: `content/utilitiesData.ts`
- **Details**: Embeds verified credential credentials and direct preview modal links hosted on Google Drive for academic and professional certifications.

### 6. Supabase SDK
- **Dependencies**: `@supabase/supabase-js`
- **Details**: Integrated into project infrastructure for optional backend database queries and analytics tracking.

---

## Project Structure

```
├── components/           # Reusable UI components
│   ├── Contact/          # Contact section & EmailJS form
│   ├── FramerMotion/     # Custom animation wrappers
│   ├── Home/             # Hero, Skills, and Epigraphs sections
│   ├── Stats/            # GitHub, Monkeytype, and LeetCode stats widgets
│   ├── EpigraphCard.tsx  # Quote display card
│   └── TopNavbar.tsx     # Site navigation header
├── content/              # Static data configuration
│   ├── epigraphs.ts      # Curated developer quotes
│   ├── meta.ts           # Page SEO metadata
│   ├── siteConfig.ts     # Global site settings & profile links
│   ├── skillsData.ts     # Tech stack categories & icons
│   └── utilitiesData.ts  # Workstation tools & certificates data
├── pages/                # Next.js page routes
│   ├── api/stats/        # Internal API routes fetching external metrics
│   ├── certificates.tsx  # Verified certificates showcase
│   ├── index.tsx         # Portfolio homepage
│   ├── projects.tsx      # Full-stack & ML projects showcase
│   ├── stats.tsx         # Live developer statistics dashboard
│   └── utilities.tsx     # Hardware, software, and tools list
├── plans/                # Implementation plans and PLANS.md tracker
├── public/               # Static assets (images, icons, manifest)
└── styles/               # Global CSS & Tailwind imports
```

---

## Environment Configuration

To run API integrations locally, create a `.env.local` file in the root directory:

```env
# EmailJS Setup
NEXT_PUBLIC_YOUR_SERVICE_ID=your_service_id
NEXT_PUBLIC_YOUR_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_YOUR_USER_ID=your_public_key

# Supabase (Optional)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## Setup & Development Commands

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Type Check**:
   ```bash
   npm run tsc
   ```

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

5. **Start Production Server**:
   ```bash
   npm run start
   ```

---

## License

Licensed under the [MIT License](LICENSE).
