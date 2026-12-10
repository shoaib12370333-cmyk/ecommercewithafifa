import { ImageResponse } from "next/og";
import { getContent } from "@/lib/store";
import { buildTheme } from "@/lib/theme";

export const dynamic = "force-dynamic";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Browser tab icon, in the current theme color.
export default async function Icon() {
  const colors = buildTheme((await getContent()).theme);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, background: colors["--brand"], color: colors["--on-brand"], fontSize: 42, fontWeight: 700 }}>
        A
      </div>
    ),
    size,
  );
}
