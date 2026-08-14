# Portfolio — Aditya K

A modern, high-performance personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Overview

Source code for the personal portfolio of **Aditya K** — a Computer Science (AIML) student at Jain University. Showcases selected full-stack and AI projects, verified certificates, workstation setup, and live developer statistics.

---

## Tech Stack

- **Framework**: Next.js (Pages Router, SSG & ISR)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons (Feather, Bootstrap, Simple Icons)
- **PWA**: `next-pwa`, `nprogress`

## Features

- **Home** — Hero, skills, and curated epigraphs
- **Projects** — Full-stack & ML project showcase
- **Certificates** — Verified credential gallery
- **Stats** — Live dashboard pulling from GitHub, LeetCode, and Monkeytype
- **Utilities** — Tools & software I use daily
- **Contact** — EmailJS-powered form
- **Dark mode**, responsive layouts, PWA support

---

## Project Structure

```
├── components/      # UI components (Contact, Home, Stats, SVG, etc.)
├── content/         # Static data config (site, skills, utilities, meta)
├── lib/             # Data layer & API helpers
├── pages/           # Next.js routes + API routes under /api/stats
├── public/          # Static assets
└── styles/          # Global CSS & Tailwind
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run dev server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. **Build for production**:
   ```bash
   npm run build && npm run start
   ```

## Environment Variables

Create a `.env.local` file:

```env
# EmailJS (contact form)
NEXT_PUBLIC_YOUR_SERVICE_ID=your_service_id
NEXT_PUBLIC_YOUR_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_YOUR_USER_ID=your_public_key

# GitHub (optional — higher rate limits)
GITHUB_TOKEN=your_github_token

# Monkeytype (optional — higher rate limits)
MONKEYTYPE_APE_KEY=your_ape_key
```

