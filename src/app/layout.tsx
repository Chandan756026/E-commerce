import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import Providers from "./Providers";

const jost = Jost({ subsets: ["latin"] });

const siteUrl = "https://www.theurbancasual.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Urban Casual — Fashion for City Life",
    template: "%s | The Urban Casual",
  },
  description:
    "Shop trendy urban fashion at The Urban Casual. Discover clothing, accessories, and curated collections that celebrate individuality and city life.",
  keywords: [
    "urban fashion",
    "casual wear",
    "city style",
    "women clothing",
    "men clothing",
    "fashion online India",
    "The Urban Casual",
    "Teetide Green Fashion",
  ],
  authors: [{ name: "Teetide Green Fashion Pvt. Ltd" }],
  creator: "Teetide Green Fashion Pvt. Ltd",
  publisher: "Teetide Green Fashion Pvt. Ltd",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "The Urban Casual",
    title: "The Urban Casual — Fashion for City Life",
    description:
      "Shop trendy urban fashion at The Urban Casual. Discover clothing, accessories, and curated collections that celebrate individuality and city life.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Urban Casual — Fashion for City Life",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Urban Casual — Fashion for City Life",
    description:
      "Shop trendy urban fashion at The Urban Casual. Discover clothing, accessories, and curated collections that celebrate individuality and city life.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={jost.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
