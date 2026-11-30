import React from "react";

export function BuatwebLogo({ className = "w-12 h-10 text-[#004AAD]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 12V36"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M7 24C7 19.2 10.6 16 15.2 16C19.8 16 23 19.2 23 24C23 28.8 19.8 32.5 15.2 32.5C10.6 32.5 7 28.8 7 24Z"
        stroke="currentColor"
        strokeWidth="3.8"
      />
      <path
        d="M27 17L32 34L38 20L44 34L49 17"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GlobeMark({ className = "w-14 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="44" cy="27" rx="41" ry="24" stroke="currentColor" strokeWidth="2.4" />
      <ellipse cx="44" cy="27" rx="26" ry="24" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="44" cy="27" rx="11" ry="24" stroke="currentColor" strokeWidth="2" />
      <line x1="3" y1="27" x2="85" y2="27" stroke="currentColor" strokeWidth="2" />
      <path d="M10 15.5C21 19 67 19 78 15.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 38.5C21 35 67 35 78 38.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function SparkleCluster({
  className = "w-14 h-14 text-[#004AAD]",
  variant = "trio",
  style,
}: {
  className?: string;
  variant?: "trio" | "row";
  style?: React.CSSProperties;
}) {
  if (variant === "row") {
    return (
      <svg
        viewBox="0 0 176 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={style}
        aria-hidden="true"
      >
        {[22, 66, 110, 154].map((cx) => (
          <path
            key={cx}
            d={`M${cx} 4C${cx + 3} 15 ${cx + 7} 19 ${cx + 18} 22C${cx + 7} 25 ${cx + 3} 29 ${cx} 40C${cx - 3} 29 ${cx - 7} 25 ${cx - 18} 22C${cx - 7} 19 ${cx - 3} 15 ${cx} 4Z`}
            fill="currentColor"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 72 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Main 4-point star */}
      <path
        d="M36 4C37.8 20.5 41.5 24.2 58 26C41.5 27.8 37.8 31.5 36 48C34.2 31.5 30.5 27.8 14 26C30.5 24.2 34.2 20.5 36 4Z"
        fill="currentColor"
      />
      {/* Bottom-left small star */}
      <path
        d="M14 36C14.8 43 16.5 44.7 23.5 45.5C16.5 46.3 14.8 48 14 55C13.2 48 11.5 46.3 4.5 45.5C11.5 44.7 13.2 43 14 36Z"
        fill="currentColor"
      />
      {/* Bottom-right tiny star */}
      <path
        d="M54 44C54.6 49 55.8 50.2 60.8 50.8C55.8 51.4 54.6 52.6 54 57.6C53.4 52.6 52.2 51.4 47.2 50.8C52.2 50.2 53.4 49 54 44Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function DotMatrix({
  rows = 3,
  cols = 4,
  className = "text-[#004AAD]",
}: {
  rows?: number;
  cols?: number;
  className?: string;
}) {
  const gap = 14;
  const width = (cols - 1) * gap + 6;
  const height = (rows - 1) * gap + 6;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <circle
            key={`${r}-${c}`}
            cx={3 + c * gap}
            cy={3 + r * gap}
            r="2"
            fill="currentColor"
          />
        ))
      )}
    </svg>
  );
}

export function TopographicWaves({
  className = "w-64 h-64 text-[#EFF1F4]",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M18 12C54 68 98 52 128 96C158 140 120 190 174 228C204 249 235 246 254 240"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M66 -8C96 42 142 30 170 72C198 114 166 164 214 196C236 210 252 210 268 206"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M116 -14C144 26 184 18 208 54C232 90 206 132 248 160"
        stroke="currentColor"
        strokeWidth="16"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LineStarRule({
  className = "w-36 h-10 text-[#004AAD]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 148 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="2" y1="20" x2="118" y2="20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M126 3C127.6 14.5 130.5 17.4 142 19C130.5 20.6 127.6 23.5 126 35C124.4 23.5 121.5 20.6 110 19C121.5 17.4 124.4 14.5 126 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SwishUnderline({
  className = "w-56 h-8 text-[#004AAD]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 22C58 6 142 14 212 10"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="228" cy="9" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function SpiralMark({
  className = "w-24 h-24 text-[#004AAD]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 110 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {[16, 30, 44, 58, 72].map((cy) => (
        <ellipse
          key={cy}
          cx="55"
          cy={cy}
          rx="48"
          ry="11"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      ))}
    </svg>
  );
}
