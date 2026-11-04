import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://ozarvi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OZARVI | Engineering What's Next",
    template: "%s | OZARVI",
  },
  description:
    "OZARVI is an independent technology company building intelligent software, digital products and scalable technology solutions.",
  keywords: [
    "OZARVI",
    "Software Engineering",
    "Artificial Intelligence",
    "Business Automation",
    "Cloud Infrastructure",
    "Technology Consulting",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "OZARVI",
    title: "OZARVI | Engineering What's Next",
    description:
      "Software, applied AI and automation engineered around real business problems.",
    images: [
      {
        url: "/ozarvi-wordmark.png",
        width: 729,
        height: 166,
        alt: "OZARVI",
      },
    ],
  },
  icons: {
    icon: "/ozarvi-symbol.png",
    shortcut: "/ozarvi-symbol.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
