import { ImageResponse } from "next/og";
import { getContent } from "@/lib/store";
import { buildTheme } from "@/lib/theme";

export const dynamic = "force-dynamic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Picture shown when the website link is shared on WhatsApp, Facebook, etc.
export default async function ShareImage() {
  const { settings, theme } = await getContent();
  const colors = buildTheme(theme);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: colors["--brand"], color: colors["--on-brand"] }}>
        <div style={{ fontSize: 76, fontWeight: 700 }}>{settings.brandName}</div>
        <div style={{ fontSize: 38, marginTop: 24 }}>{settings.tagline}</div>
        <div style={{ width: 160, height: 12, marginTop: 40, background: colors["--accent"], borderRadius: 6 }} />
      </div>
    ),
    size,
  );
}
