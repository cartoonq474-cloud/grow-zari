import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Grow Zari — IT Engineering & Search-Led Growth";

export default function OpenGraphImage() {
  const logoBase64 = readFileSync(
    path.join(process.cwd(), "public/assets/growzari-logo.png")
  ).toString("base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#021639",
          color: "#FFFFFF",
          padding: "72px",
          fontFamily: "sans-serif",
          border: "8px solid #09326B",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(124, 196, 255, 0.25)",
            paddingBottom: "28px",
          }}
        >
          <img
            src={`data:image/png;base64,${logoBase64}`}
            alt="Grow Zari"
            width={262}
            height={44}
          />
          <span style={{ fontSize: "18px", color: "#54CE95", fontWeight: 600 }}>
            IT Engineering + Marketing
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: "58px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Build the digital platform that compounds organic growth.
          </div>
          <div style={{ fontSize: "24px", color: "#C5D5EA", lineHeight: 1.45 }}>
            Web Design · Web Development · Mobile Apps · SEO · Digital Marketing · Social · Video
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(124, 196, 255, 0.25)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9DACCD",
          }}
        >
          <span>Kathmandu, Nepal · NP · US · UK · DE · AU · PT</span>
          <span style={{ color: "#54CE95", fontWeight: 700 }}>growzari.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
