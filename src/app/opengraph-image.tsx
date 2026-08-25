import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const runtime = "edge";
export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(145deg, #053f37 0%, #0a6b5f 55%, #12a594 100%)",
          color: "#f2faf7",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#1dbf73",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#053f37",
            }}
          >
            NR
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>NR Trust Lab</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
            Every batch, verified in the open
          </div>
          <div style={{ fontSize: 28, opacity: 0.9, maxWidth: 820 }}>
            Independent third-party batch certificates · Portfolio demo by Nitin Rachabathuni
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, opacity: 0.85 }}>
          <span>Product → Batch → Certificate</span>
          <span>nr-batch-trust.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
