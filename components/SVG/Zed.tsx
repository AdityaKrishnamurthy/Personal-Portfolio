import React from "react";

export default function Zed({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3.75 4.5h16.5v3.25L9.25 16.25H20.25V19.5H3.75v-3.25L14.75 7.75H3.75V4.5z" />
    </svg>
  );
}
