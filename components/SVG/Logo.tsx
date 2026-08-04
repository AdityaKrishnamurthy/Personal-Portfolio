import React from "react";

export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Geometric A monogram with evenodd cutout */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20 3.5L3.5 36.5H11L14.35 28.5H25.65L29 36.5H36.5L20 3.5ZM20 13.5L16.55 22H23.45L20 13.5Z"
        fill="currentColor"
      />
      {/* Emerald accent crossbar */}
      <rect x="14" y="21.25" width="12" height="2.75" rx="0.6" fill="#10b981" />
    </svg>
  );
}
