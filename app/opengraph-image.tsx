import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// The card shown when a link to the site is shared on LinkedIn, Slack, X and friends.
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "#ededed",
          padding: "68px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#ededed",
              color: "#0a0a0a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ fontSize: 26, fontWeight: 600 }}>{site.name}</div>
            <div style={{ fontSize: 20, color: "#8f8f8f" }}>{site.role}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.04em",
              maxWidth: 1000,
            }}
          >
            <span>{site.headline}&nbsp;</span>
            <span style={{ color: "#8f8f8f" }}>{site.headlineMuted}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 4, borderRadius: 2, background: "#52a8ff" }} />
            <div style={{ fontSize: 22, color: "#a1a1a1" }}>{site.tagline}</div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#8f8f8f" }}>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
          <span>{site.status}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
