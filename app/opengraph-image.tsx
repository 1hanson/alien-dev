import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "ALIEN.DEV — AI Developer & Designer"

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
          backgroundColor: "#080808",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 32,
            color: "#4ade80",
            letterSpacing: 8,
            textTransform: "uppercase",
          }}
        >
          ✦ Accra, Ghana · Open to remote
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: "#f5f5f5",
            maxWidth: 900,
            lineHeight: 1.1,
            marginTop: 24,
          }}
        >
          AI Websites & AI UGC Ads That Sell
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#9ca3af",
            marginTop: 20,
          }}
        >
          Web Dev + Prompt Engineering + Design — by Hanson Nuertey (ALIEN.DEV)
        </div>
      </div>
    ),
    size
  )
}