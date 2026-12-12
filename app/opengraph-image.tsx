import { ImageResponse } from "next/og"

import { BRAND_NAME } from "@/data/portfolio"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = `${BRAND_NAME} — Hanson Nuertey`

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#121417",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 28,
            color: "#7bdca4",
            letterSpacing: 7,
            textTransform: "uppercase",
          }}
        >
          Accra, Ghana · Open to remote
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            color: "#f5f5f4",
            maxWidth: 1000,
            lineHeight: 1.12,
            marginTop: 28,
          }}
        >
          FULL STACK DEVELOPER | LINUX SYSTEM ADMINISTRATOR | GO DEVELOPER
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#a8aba5",
            marginTop: 22,
          }}
        >
          Building software. Managing systems. Creating digital experiences.
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#7bdca4",
            marginTop: 34,
            letterSpacing: 5,
          }}
        >
          {BRAND_NAME}
        </div>
      </div>
    ),
    size
  )
}
