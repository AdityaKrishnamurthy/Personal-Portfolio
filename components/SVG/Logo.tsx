import React from "react";

export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="ak-logo-grad-light" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="ak-logo-grad-dark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="ak-accent-dot" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>

      {/* Outer Geometric Frame / Apex 'A' */}
      <path
        d="M 6 29 L 18 5 L 30 29"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-gray-900 dark:text-white transition-colors"
      />

      {/* Interlocking 'K' Wing */}
      <path
        d="M 12 17 H 25 M 18 17 L 27 8 M 18 17 L 27 26"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-gray-900 dark:text-white transition-colors"
      />

      {/* Glowing Tech Accent Dot */}
      <circle cx="18" cy="11" r="2.2" fill="url(#ak-accent-dot)" />
    </svg>
  );
}
