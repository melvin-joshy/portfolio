import type { Metadata } from "next";
import { SHARE_IMAGE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "From B.Arch to product design: Melvin Joshy on building digital experiences with intention. Two years in, 5+ products shipped.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About · Melvin Joshy",
    description:
      "From B.Arch to product design: building digital experiences with intention.",
    url: `${SITE_URL}/about`,
    type: "profile",
    images: [SHARE_IMAGE],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`html, body { overflow: auto !important; }`}</style>
      {children}
    </>
  );
}
