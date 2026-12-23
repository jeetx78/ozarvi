import type { Metadata } from "next";
import "./globals.css";
import {SiteShell} from "../components/site";

const siteUrl = "https://ozarvi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ozarvi Technologies | Enterprise Software, AI & Digital Commerce",
    template: "%s | Ozarvi Technologies",
  },
  description:
    "Ozarvi Technologies delivers enterprise software engineering, applied AI, digital commerce, automation and cloud modernisation solutions.",
  keywords: [
    "Ozarvi Technologies",
    "Enterprise Commerce",
    "HCL Commerce",
    "Software Engineering",
    "Artificial Intelligence",
    "Business Automation",
    "Cloud Infrastructure",
    "Technology Consulting",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Ozarvi Technologies",
    title: "Ozarvi Technologies | Enterprise Software, AI & Digital Commerce",
    description:
      "Enterprise software, AI and commerce engineering for digital transformation.",
    images: [
      {
        url: "/ozarvi-technologies.webp",
        width: 729,
        height: 217,
        alt: "Ozarvi Technologies",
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
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
