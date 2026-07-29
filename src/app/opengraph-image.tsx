import { ImageResponse } from "next/og";
import { profile } from "@/data/resume";

export const alt = `${profile.name} - ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #05060d 0%, #0b0e18 60%, #111827 100%)",
          color: "#e8ebf5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 90,
              height: 90,
              borderRadius: 24,
              background: "linear-gradient(135deg, #22d3ee, #4f7dff, #a855f7)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
              color: "#04121a",
            }}
          >
            {profile.initials}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#8b93ab",
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            marginTop: 16,
            color: "#22d3ee",
          }}
        >
          {profile.title} · Cloud &amp; Automation Specialist
        </div>
      </div>
    ),
    { ...size }
  );
}
