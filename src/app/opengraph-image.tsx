import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0e2e50", color: "#fff" }}>
      <div style={{ fontSize: 86, fontWeight: 700 }}>Blue &amp; White</div>
      <div style={{ fontSize: 44, color: "#b6dfff", marginTop: 18 }}>HR Management Services</div>
    </div>,
    size,
  );
}
