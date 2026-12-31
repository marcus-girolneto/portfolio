import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#08090a",
        padding: "72px 80px",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", fontSize: 68, lineHeight: 1.12 }}>
        I’ve built software for clinics, restaurants, banks, blockchains and AI.
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 30 }}>
        <span>{site.fullName}</span>
        <span style={{ color: "#a5a9b2" }}>{site.title}</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
