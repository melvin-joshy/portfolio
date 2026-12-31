import type { Metadata } from "next";
import { Bebas_Neue, Caveat, Geist, Geist_Mono, Pixelify_Sans, Spectral } from "next/font/google";
import "./globals.css";
import RouteTransition from "@/components/RouteTransition";
import CustomCursor from "@/components/CustomCursor";
import MelvinAI from "@/components/MelvinAI";
import { SITE_URL } from "@/lib/site";

// Self-hosted via next/font — no render-blocking @import, no extra round-trips,
// no layout shift. Variables match the names used across globals.css/components.
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify", display: "swap" });
const spectral = Spectral({
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const fontVars = `${bebas.variable} ${caveat.variable} ${pixelify.variable} ${spectral.variable} ${geist.variable} ${geistMono.variable}`;

export const metadata: Metadata = {
  // Resolves relative OG/icon/canonical URLs to absolute — without this,
  // social cards and the opengraph-image resolve against localhost in prod.
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Melvin Joshy · Product Designer",
    template: "%s · Melvin Joshy",
  },
  description:
    "Founding-level product designer. 5+ shipped AI-native products, solo. Zero to one, repeatedly.",
  openGraph: {
    title: "Melvin Joshy · Product Designer",
    description:
      "Founding-level product designer. 5+ shipped AI-native products, solo.",
    url: SITE_URL,
    siteName: "Melvin Joshy",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melvin Joshy · Product Designer",
    description:
      "Founding-level product designer. 5+ shipped AI-native products, solo.",
  },
};

/* Scroll reveals are server-rendered at opacity 0 and the homepage intro covers the
   page until it plays. Without JavaScript neither ever finishes, so show everything. */
const NO_JS_CSS = `
.mj-intro{display:none!important}
.mj-shell [style*="opacity:0;"],.mj-shell [style$="opacity:0"]{opacity:1!important;transform:none!important}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVars}>
      <body className="antialiased">
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NO_JS_CSS }} />
        </noscript>
        <CustomCursor />
        {/* Site shell — shifts left when the Melvin AI panel is docked (see .mj-shell). */}
        <div id="mj-shell" className="mj-shell">
          <RouteTransition>{children}</RouteTransition>
        </div>
        <MelvinAI />
      </body>
    </html>
  );
}
