import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = `${PROFILE.name} — ${PROFILE.role} · Portafolio y casos de estudio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const PLATE_POINTS = "6,6 90,6 112,28 112,112 18,112 6,100";
const J_PATH = "M 39 28 H 58 V 84 L 44 98 H 27 L 15 86 V 65 H 33 V 79 H 39 V 28 Z";
const P_PATH =
  "M 54 28 H 89 L 102 41 V 62 L 89 75 H 73 V 98 H 54 V 28 Z M 73 43 V 60 H 84 V 43 H 73 Z";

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
          backgroundColor: "#F4F3EE",
          backgroundImage:
            "radial-gradient(rgba(13, 13, 13, 0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
          padding: "40px 48px",
          color: "#0D0D0D",
          fontFamily: "sans-serif",
        }}
      >
        {/* Main Brutalist Editorial Frame */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            backgroundColor: "#FFFFFF",
            border: "3px solid #0D0D0D",
            boxShadow: "10px 10px 0 #0D0D0D",
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#0D0D0D",
              color: "#F4F3EE",
              padding: "16px 28px",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  backgroundColor: "#FF4D00",
                }}
              />
              <span>JEAN ORTIZ · {PROFILE.handle}</span>
            </div>
            <span style={{ color: "#FF6224" }}>FULL-STACK / AI DEVELOPER</span>
          </div>

          {/* Center Body */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 36,
              padding: "32px 36px",
              flex: 1,
            }}
          >
            {/* Left Copy */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                maxWidth: 780,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#D93F00",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                <span>00 / SABANETA, ANTIOQUIA · COLOMBIA</span>
                <span style={{ color: "#0D0D0D" }}>·</span>
                <span style={{ color: "#0047D6" }}>COFUNDADOR CHRONOSOFT</span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  marginTop: 18,
                  fontSize: 64,
                  fontWeight: 900,
                  lineHeight: 1.02,
                  letterSpacing: "-0.04em",
                  color: "#0D0D0D",
                }}
              >
                <span>Conecto software,&nbsp;</span>
                <span
                  style={{
                    backgroundColor: "#FF4D00",
                    color: "#FFFFFF",
                    border: "3px solid #0D0D0D",
                    padding: "2px 14px",
                    boxShadow: "5px 5px 0 #0D0D0D",
                  }}
                >
                  IA
                </span>
                <span>&nbsp;y el mundo real.</span>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  marginTop: 28,
                }}
              >
                {["3 SEDES ACTIVAS", "< 3 SEG LPR", "CHRONO POS", "MCP + AGENTES IA"].map(
                  (tag, idx) => (
                    <div
                      key={tag}
                      style={{
                        display: "flex",
                        padding: "8px 14px",
                        border: "2px solid #0D0D0D",
                        backgroundColor: idx === 0 ? "#0D0D0D" : "#F4F3EE",
                        color: idx === 0 ? "#F4F3EE" : "#0D0D0D",
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {tag}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Right Heavy Brutalist JP Monolith */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 128 128"
                width="206"
                height="206"
              >
                <g transform="translate(9, 9)">
                  <polygon
                    points={PLATE_POINTS}
                    fill="#FF4D00"
                    stroke="#0D0D0D"
                    strokeWidth="4.5"
                  />
                </g>
                <polygon
                  points={PLATE_POINTS}
                  fill="#0D0D0D"
                  stroke="#0D0D0D"
                  strokeWidth="5"
                />
                <rect x="15" y="15" width="7" height="5" fill="#FF4D00" />
                <rect x="25" y="15" width="12" height="5" fill="#F4F3EE" />
                <g transform="translate(5, 5)">
                  <path d={J_PATH} fill="#0047D6" />
                </g>
                <path d={J_PATH} fill="#F4F3EE" />
                <path
                  fillRule="evenodd"
                  d={P_PATH}
                  fill="#FF4D00"
                  stroke="#0D0D0D"
                  strokeWidth="7"
                />
              </svg>
            </div>
          </div>

          {/* Bottom Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "3px solid #0D0D0D",
              backgroundColor: "#F4F3EE",
              padding: "16px 28px",
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.04em",
            }}
          >
            <span>NEXT.JS · NESTJS · FLUTTER · MCP · AGENTES IA</span>
            <span style={{ color: "#0047D6" }}>jepierre-dev.vercel.app</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
