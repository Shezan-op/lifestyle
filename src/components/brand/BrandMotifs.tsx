import React from "react";

export function TaarikaStitchLine({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 180"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M-20 120 C 260 20, 480 180, 760 80 C 1020 -10, 1220 150, 1460 64"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="6 6"
      />
      <path
        d="M-20 134 C 260 34, 480 194, 760 94 C 1020 4, 1220 164, 1460 78"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.55"
      />
    </svg>
  );
}

export function OvelleWaveDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 64"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M0 32 C 260 68, 520 -4, 780 30 C 1040 64, 1260 8, 1440 32 L1440 64 L0 64 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M14 8H3M7 4L3 8l4 4" />
    </svg>
  );
}

export function PlayIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 2.8v10.4L13 8 4 2.8z" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M3 6h14M3 10h14M3 14h14" />
    </svg>
  );
}
