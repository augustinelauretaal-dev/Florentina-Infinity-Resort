import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Florentina Infinity Resort | Swimming Pool Resort in Nueva Ecija",
    template: "%s | Florentina Infinity Resort"
  },
  description: "Experience relaxation and fun at Florentina Infinity Resort in Baloc, Santo Domingo, Nueva Ecija. Enjoy our wave pool, shaded swimming areas, cottages, and family-friendly amenities.",
  keywords: [
    "swimming pool resort",
    "wave pool",
    "Nueva Ecija resort",
    "Santo Domingo resort",
    "family resort",
    "day swimming",
    "night swimming",
    "cottage rental",
    "Florentina Infinity Resort",
    "Baloc resort",
    "infinity pool"
  ],
  authors: [{ name: "Florentina Infinity Resort" }],
  creator: "Florentina Infinity Resort",
  publisher: "Florentina Infinity Resort",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://florentina-resort.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://florentina-resort.vercel.app",
    title: "Florentina Infinity Resort | Swimming Pool Resort in Nueva Ecija",
    description: "Experience relaxation and fun at Florentina Infinity Resort. Enjoy our wave pool, shaded swimming areas, and family-friendly amenities.",
    siteName: "Florentina Infinity Resort",
    images: [
      {
        url: "/resort-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Florentina Infinity Resort - Swimming Pool Resort",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Florentina Infinity Resort | Swimming Pool Resort in Nueva Ecija",
    description: "Experience relaxation and fun at Florentina Infinity Resort. Enjoy our wave pool, shaded swimming areas, and family-friendly amenities.",
    images: ["/resort-hero.jpg"],
  },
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
