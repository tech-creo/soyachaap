import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const anton = localFont({ src: "./fonts/Anton-Regular.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const inter = localFont({ src: "./fonts/Inter-Variable.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });

// Used for link previews (WhatsApp, Instagram, etc.). On Vercel this picks up the live domain automatically.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "The Soya Chaap Co. | High-Protein Soya Chaap · Order Online",
  description:
    "High-protein, pure veg soya chaap straight off the tandoor. Order direct from The Soya Chaap Co., Arekere, Bannerghatta Road, Bengaluru.",
  openGraph: {
    title: "The Soya Chaap Co. | Order Online",
    description: "Hungry? Protein-packed soya chaap off the tandoor. 100% pure veg. Rated 4.3 on Google & Zomato.",
    images: ["/images/skewer-fire.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ce3027",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
