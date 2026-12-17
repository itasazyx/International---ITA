import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 999,
          backgroundColor: "#070a12",
        }}
      >
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none">
          <defs>
            <radialGradient id="bg" cx="28%" cy="20%" r="82%">
              <stop offset="0%" stopColor="#1d2b4a" />
              <stop offset="45%" stopColor="#0b101d" />
              <stop offset="100%" stopColor="#05060b" />
            </radialGradient>
            <linearGradient id="rim" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="48%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
            <linearGradient id="gi" x1="15" y1="16" x2="24" y2="45" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="gt" x1="21" y1="19" x2="36" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="ga" x1="33" y1="22" x2="51" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f0abfc" />
              <stop offset="45%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="30" fill="url(#bg)" stroke="url(#rim)" strokeWidth="2.2" />
          <path
            d="M15.2 16.5H24.4V20.2H21.8V40.8H24.4V44.5H15.2V40.8H17.8V20.2H15.2V16.5Z"
            fill="url(#gi)"
          />
          <path
            d="M21 19H41.4V22.9H33.2V47.5H29V22.9H21V19Z"
            fill="#070a12"
            stroke="#070a12"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M21 19H41.4V22.9H33.2V47.5H29V22.9H21V19Z"
            fill="url(#gt)"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M39.5 21.6H43.5L51.2 47.5H47L45.1 41.3H37.9L36 47.5H31.8L39.5 21.6ZM44 37.6L41.5 28.1L39 37.6H44Z"
            fill="#070a12"
            stroke="#070a12"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M39.5 21.6H43.5L51.2 47.5H47L45.1 41.3H37.9L36 47.5H31.8L39.5 21.6ZM44 37.6L41.5 28.1L39 37.6H44Z"
            fill="url(#ga)"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
