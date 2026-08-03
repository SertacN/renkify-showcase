import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Paylaşım önizlemesi (OG + Twitter). Tüm sayfalar için ortak 1200x630 görsel.
export const runtime = "nodejs";
export const alt = "Renkify — Fotoğraflarını boyama şablonuna dönüştür";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  // public/ standalone build'de mevcut; küçük ikonu base64 gömüyoruz.
  const logo = readFileSync(join(process.cwd(), "public/android-chrome-512x512.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          background:
            "linear-gradient(135deg, #FFF6EF 0%, #FFE4CF 55%, #FFE4EC 100%)",
        }}
      >
        <img
          src={logoSrc}
          width={240}
          height={240}
          alt="Renkify"
          style={{ borderRadius: 52 }}
        />
        <div style={{ fontSize: 84, fontWeight: 800, color: "#E85F8C" }}>
          Renkify
        </div>
        <div style={{ fontSize: 36, color: "#A28D99" }}>
          Fotoğraflarını boyama şablonuna dönüştür
        </div>
      </div>
    ),
    { ...size },
  );
}
