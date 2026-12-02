import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next";
import React from "react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dducnv.dev"),
  title: {
    default: "Nguyễn Văn Đức - Indie Developer & Software Engineer",
    template: "%s | Nguyễn Văn Đức",
  },
  description:
    "Indie mobile & web developer specializing in Flutter, Dart, Next.js, and Flame Engine. Creator of Unblox - Tap Block Away 3D, Decopix, Tessera Arcade, Modipix, CyberSafe, and Grutab.",
  keywords: [
    "Nguyễn Văn Đức",
    "dducnv",
    "Duc's Innovation Lab",
    "Flutter developer",
    "Indie game developer",
    "Unblox - Tap Block Away 3D",
    "Unblox 3D",
    "Decopix",
    "Tessera Arcade",
    "Modipix",
    "CyberSafe",
    "Grutab",
  ],
  authors: [{ name: "Nguyễn Văn Đức", url: "https://dducnv.dev" }],
  creator: "Nguyễn Văn Đức",
  publisher: "Duc's Innovation Lab",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    url: "https://dducnv.dev",
    siteName: "Nguyễn Văn Đức — Duc's Innovation Lab",
    title: "Nguyễn Văn Đức - Indie Developer & Software Engineer",
    description:
      "Indie mobile & web developer building minimal, high-performance apps and games: Unblox - Tap Block Away 3D, Decopix, Tessera Arcade, Modipix, CyberSafe, and Grutab.",
    images: [
      {
        url: "/avatar.jpg",
        width: 800,
        height: 800,
        alt: "Nguyễn Văn Đức - Indie Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyễn Văn Đức - Indie Developer & Software Engineer",
    description:
      "Creator of Unblox - Tap Block Away 3D, Decopix, Tessera Arcade, Modipix, CyberSafe, and Grutab.",
    images: ["/avatar.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16" },
      { url: "/favicon-32x32.png", sizes: "32x32" },
      { url: "/favicon-96x96.png", sizes: "96x96" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="dRDnqYlJmIUyDeb5jrw2PprrJisSDrAXeU36j1BwzAg" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-white text-zinc-900 selection:bg-gray-200 selection:text-black`}>
        
        <div className="relative z-10">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
