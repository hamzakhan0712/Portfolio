import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Hamza Khan, Python backend engineer in Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const face = await readFile(join(process.cwd(), "public/hamza-khan-logo.jpg"));
  const faceSrc = `data:image/jpeg;base64,${face.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#FAFAF9",
          backgroundImage: "radial-gradient(rgba(24,24,27,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#18181B",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={faceSrc}
            width={72}
            height={72}
            alt=""
            style={{ borderRadius: 999, border: "4px solid #FFFFFF", boxShadow: "0 0 0 2px #D6D3D1" }}
          />
          <div style={{ fontSize: 32, fontWeight: 600 }}>Hamza Khan</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, maxWidth: 900 }}>
            I build the backend of business software.
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 36, fontSize: 28, color: "#52525B" }}>
            <span style={{ color: "#4F46E5", fontWeight: 600 }}>Python backend engineer</span>
            <span>Django, FastAPI, PostgreSQL. Thane, Mumbai.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
