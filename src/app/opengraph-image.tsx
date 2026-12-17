import { ImageResponse } from "next/og";

export const alt =
  "ITA — International Technologies Agency | Custom Websites & Ready-Made Templates";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#050508",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.24), transparent 45%), radial-gradient(circle at 82% 75%, rgba(168,85,247,0.24), transparent 50%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg viewBox="0 0 64 64" width="58" height="58" fill="none">
              <defs>
                <linearGradient id="og-rim" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
                <linearGradient id="og-i" x1="13" y1="15" x2="24" y2="45" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
                <linearGradient id="og-t" x1="20" y1="17" x2="36" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#cbd5e1" />
                </linearGradient>
                <linearGradient id="og-a" x1="30" y1="20" x2="51" y2="49" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#e879f9" />
                  <stop offset="50%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
              <circle cx="32" cy="32" r="30" fill="#0b101d" stroke="url(#og-rim)" strokeWidth="2" />
              <path
                d="M15.2 16.5H24.4V20.2H21.8V40.8H24.4V44.5H15.2V40.8H17.8V20.2H15.2V16.5Z"
                fill="url(#og-i)"
              />
              <path
                d="M21 19H41.4V22.9H33.2V47.5H29V22.9H21V19Z"
                fill="#070a12"
                stroke="#070a12"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M21 19H41.4V22.9H33.2V47.5H29V22.9H21V19Z"
                fill="url(#og-t)"
              />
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
                fill="url(#og-a)"
              />
            </svg>
            <div style={{ fontSize: 22, fontWeight: 600, color: "#e4e4e7" }}>
              International Technologies Agency
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(52,211,153,0.4)",
              backgroundColor: "rgba(52,211,153,0.12)",
              color: "#6ee7b7",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#34d399",
              }}
            />
            <span>Available Worldwide · USD</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Fast, High-Converting Websites &amp; Interactive Templates.
          </div>
          <div style={{ fontSize: 26, color: "#a1a1aa", lineHeight: 1.4 }}>
            Launch today with 60fps Ready-Made Next.js templates — or commission a
            Custom Build with dedicated post-launch support.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {[
            "60fps Zero-Lag Liquid Glass",
            "15 Ready-Made Templates ($45-$129)",
            "Custom Builds from $500",
          ].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "rgba(255,255,255,0.06)",
                fontSize: 18,
                color: "#bae6fd",
                fontWeight: 600,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
