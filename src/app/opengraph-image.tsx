import { ImageResponse } from "next/og";

export const alt = "Ahmad Munab — Student · Founder · Software Engineer · Debater";
export const size = { width: 1200, height: 630 };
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
          background: "radial-gradient(circle at 85% 15%, rgba(61, 99, 255, 0.28), transparent 50%), #09090b",
          color: "#f5f4f1",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              color: "#b0afa9",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#ff5a1f",
              }}
            />
            munab.vercel.app
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.16)",
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            AM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 82, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.96 }}>
            Ahmad Munab
          </div>
          <div style={{ fontSize: 34, color: "#9eb6ff", fontWeight: 500 }}>
            Founder · Software Engineer · Debater
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 44,
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 28,
            fontSize: 22,
            color: "#d3d2cd",
          }}
        >
          <div>1,100+ Users Served</div>
          <div>30K+ Page Views</div>
          <div>20+ Global Clients</div>
          <div>17 y/o · SSC Candidate</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
