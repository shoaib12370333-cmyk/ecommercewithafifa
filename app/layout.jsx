import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import { getContent } from "@/lib/store";
import { buildTheme } from "@/lib/theme";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });

// Always read fresh content, so admin changes show immediately.
export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { settings } = await getContent();
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: `${settings.brandName} | ${settings.tagline}`,
      template: `%s | ${settings.brandName}`,
    },
    description: settings.heroText,
    openGraph: { siteName: settings.brandName, type: "website" },
  };
}

export async function generateViewport() {
  const { theme } = await getContent();
  return { themeColor: buildTheme(theme)["--brand"] };
}

export default async function RootLayout({ children }) {
  const { theme } = await getContent();
  // The font classes must sit on <html>, next to the theme colors.
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} style={buildTheme(theme)} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
