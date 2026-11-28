import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";

import { SITE_URL } from "@/lib/site-url";
import { getSite } from "@/sanity/queries";

import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const title = site.browserTitle || `${site.name} · ${site.title}`;
  const description = site.description || site.tagline;
  // og-image.jpg is a static card (public/og-image.jpg); regenerate it if her
  // name or title changes.
  const image = { url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — ${site.title}` };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: { type: "website", url: "/", siteName: site.name, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
