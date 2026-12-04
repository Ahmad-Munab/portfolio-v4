import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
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
          background: "#09090b",
          borderRadius: 14,
          border: "2px solid rgba(111, 144, 255, 0.35)",
          color: "#f5f4f1",
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
        }}
      >
        AM
      </div>
    ),
    { ...size },
  );
}
