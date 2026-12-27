import { ImageResponse } from "next/og";

export const alt = "Codreal — Design, Engineering & AI Studio";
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
          padding: "76px 84px",
          background: "#ffffff",
          color: "#171815",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "-0.04em",
          }}
        >
          <span>codreal</span>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 9,
              background: "#f07e11",
            }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 930,
              fontSize: 72,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: "-0.055em",
            }}
          >
            <div style={{ display: "flex" }}>Design, engineering</div>
            <div style={{ display: "flex" }}>&amp; AI. Made real.</div>
          </div>
          <div
            style={{
              color: "#77736c",
              fontSize: 24,
              lineHeight: 1.4,
            }}
          >
            Digital products for ambitious startups.
          </div>
        </div>
        <div
          style={{
            width: 82,
            height: 4,
            borderRadius: 4,
            background: "#f07e11",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
