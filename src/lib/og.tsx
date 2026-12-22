import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const ogSize = { width: 1200, height: 630 };

type OgOptions = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tags: string[];
  accent?: [string, string];
};

/** Renders a social preview card. Uses Latin text only so no extra font files are required. */
export function renderOgImage({ eyebrow, title, subtitle, tags, accent = ["#38bdf8", "#a78bfa"] }: OgOptions) {
  const [from, to] = accent;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #05070d 0%, #0b1428 55%, #1a1033 100%)",
          color: "#e8edf7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: `linear-gradient(135deg, ${from}, ${to})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
              fontWeight: 800,
              color: "#04121f",
            }}
          >
            {profile.initials}
          </div>
          <div style={{ display: "flex", fontSize: "26px", color: "#9aa6bd" }}>{eyebrow}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: "80px", fontWeight: 800, letterSpacing: "-2px" }}>{title}</div>
          <div
            style={{
              display: "flex",
              fontSize: "36px",
              fontWeight: 600,
              marginTop: "12px",
              backgroundImage: `linear-gradient(90deg, ${from}, ${to})`,
              backgroundClip: "text",
              color: "transparent",
              maxWidth: "1050px",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: "999px",
                border: "1px solid rgba(148,163,184,0.3)",
                background: "rgba(17,23,38,0.7)",
                fontSize: "22px",
                color: "#e8edf7",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
