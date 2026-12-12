import { ImageResponse } from "next/og";

import { profile } from "@/content/profile";
import { loadGoogleFont } from "@/lib/og-fonts";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const label = "IVAN PEŠIĆ · NIŠ, SERBIA";
const footer = "ivanpesic.net";

export default async function OpengraphImage() {
  const [serif, sans] = await Promise.all([
    loadGoogleFont("Newsreader", 400, profile.headline),
    loadGoogleFont("IBM Plex Sans", 500, label + footer + profile.availability),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#F5F2EB",
        color: "#1A1A17",
        padding: "72px 80px",
        fontFamily: "Plex",
      }}
    >
      <div style={{ fontSize: 22, letterSpacing: 3, color: "#5E5B53" }}>{label}</div>
      <div style={{ fontFamily: "Newsreader", fontSize: 72, lineHeight: 1.1, maxWidth: 980 }}>
        {profile.headline}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #D9D4C7",
          paddingTop: 28,
          fontSize: 24,
          color: "#2D5A3D",
        }}
      >
        <span>{footer}</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: serif, weight: 400, style: "normal" },
        { name: "Plex", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
