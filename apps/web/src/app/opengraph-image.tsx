import { ImageResponse } from "next/og";

/** Image de partage par défaut (réseaux sociaux, messageries) : 1200 × 630. */
export const alt = "Florian DELAHAYE - Docteur en géographie, expert SIG, télédétection et imagerie aérienne";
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
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0f3d4c 0%, #1d6a80 70%, #e0a030 140%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#e0a030", textTransform: "uppercase" }}>
          Site personnel · floriandelahaye.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>Florian DELAHAYE</div>
          <div style={{ marginTop: 24, fontSize: 40, color: "rgba(255,255,255,0.9)" }}>
            Docteur en géographie · Expert SIG, télédétection et imagerie aérienne
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 28, color: "rgba(255,255,255,0.85)" }}>
          <span>SIG</span>
          <span>·</span>
          <span>Télédétection</span>
          <span>·</span>
          <span>Drone</span>
          <span>·</span>
          <span>PostGIS</span>
          <span>·</span>
          <span>GEOMAZONE</span>
        </div>
      </div>
    ),
    size,
  );
}
