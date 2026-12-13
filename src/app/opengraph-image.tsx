import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card (Open Graph / X), generated at build time. */
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", profile.photo));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0a0a", color: "#fafafa", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 24, color: "#a1a1a1" }}>Portfolio</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{profile.firstName}</div>
            <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1, color: "#6b6b6b" }}>{profile.lastName}</div>
            <div style={{ fontSize: 32, marginTop: 28, color: "#d4d4d4" }}>{profile.title}</div>
          </div>
          <div style={{ fontSize: 22, color: "#6b6b6b" }}>{`${profile.university} · Sri Lanka`}</div>
        </div>
        <img
          src={src}
          alt=""
          width={380}
          height={486}
          style={{ objectFit: "cover", objectPosition: "top", borderRadius: 36, border: "1px solid rgba(255,255,255,.16)" }}
        />
      </div>
    ),
    size,
  );
}
