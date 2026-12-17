import { useId } from "react";

interface ItaLogoProps {
  size?: number;
  className?: string;
  interactive?: boolean;
}

/**
 * Official ITA (International Technologies Agency) Interlocking Monogram Logo.
 * 3 stepped overlapping optical planes (I · T · A) with precision weave knockouts
 * so all three letters interlock cleanly while staying 100% legible at 24px–512px.
 */
export function ItaLogo({
  size = 40,
  className = "",
  interactive = true,
}: ItaLogoProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <span
      className={`ita-logo-orb relative inline-flex shrink-0 items-center justify-center rounded-full ${
        interactive ? "ita-logo-interactive" : ""
      } ${className}`}
      style={{ width: size, height: size }}
      aria-label="ITA Logo"
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        className="block h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-bg`} cx="28%" cy="20%" r="82%">
            <stop offset="0%" stopColor="#1d2b4a" />
            <stop offset="45%" stopColor="#0b101d" />
            <stop offset="100%" stopColor="#05060b" />
          </radialGradient>
          <radialGradient id={`${uid}-sheen`} cx="26%" cy="18%" r="52%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id={`${uid}-rim`}
            x1="8"
            y1="6"
            x2="56"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient
            id={`${uid}-i`}
            x1="15"
            y1="16"
            x2="24"
            y2="45"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient
            id={`${uid}-t`}
            x1="21"
            y1="19"
            x2="36"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient
            id={`${uid}-a`}
            x1="33"
            y1="22"
            x2="51"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#f0abfc" />
            <stop offset="45%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* Obsidian Liquid Glass Orb */}
        <circle
          cx="32"
          cy="32"
          r="30"
          fill={`url(#${uid}-bg)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.5"
        />
        <circle cx="32" cy="32" r="29.2" fill={`url(#${uid}-sheen)`} />
        <circle
          cx="32"
          cy="32"
          r="27.6"
          stroke="#ffffff"
          strokeOpacity="0.08"
          strokeWidth="0.75"
        />

        {/* LAYER 1 (Back-Left): Architectural I */}
        <g className="ita-plane-i">
          <path
            d="M15.2 16.5H24.4V20.2H21.8V40.8H24.4V44.5H15.2V40.8H17.8V20.2H15.2V16.5Z"
            fill={`url(#${uid}-i)`}
          />
        </g>

        {/* LAYER 2 (Middle-Center): Interlocking T */}
        <g className="ita-plane-t">
          <path
            d="M21 19H41.4V22.9H33.2V47.5H29V22.9H21V19Z"
            fill="#070a12"
            stroke="#070a12"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M21 19H41.4V22.9H33.2V47.5H29V22.9H21V19Z"
            fill={`url(#${uid}-t)`}
          />
        </g>

        {/* LAYER 3 (Front-Right): Interlocking A */}
        <g className="ita-plane-a">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M39.5 21.6H43.5L51.2 47.5H47L45.1 41.3H37.9L36 47.5H31.8L39.5 21.6ZM44 37.6L41.5 28.1L39 37.6H44Z"
            fill="#070a12"
            stroke="#070a12"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M39.5 21.6H43.5L51.2 47.5H47L45.1 41.3H37.9L36 47.5H31.8L39.5 21.6ZM44 37.6L41.5 28.1L39 37.6H44Z"
            fill={`url(#${uid}-a)`}
          />
        </g>
      </svg>
    </span>
  );
}
