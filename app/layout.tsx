import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import React from "react";
import { LocaleProvider } from "@/components/locale-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dducnv.dev"),
  title: {
    default: "Nguyễn Văn Đức — Mobile & Indie Game Developer",
    template: "%s | Nguyễn Văn Đức",
  },
  description:
    "Lập trình viên di động, game indie và web tại Duc's Innovation Lab. Tác giả của Unblox 3D, Modipix, CyberSafe, Decopix, Tessera và Grutab.",
  keywords: [
    "Nguyễn Văn Đức",
    "Duc Nguyen",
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
    title: "Nguyễn Văn Đức — Mobile & Indie Game Developer",
    description:
      "Mobile, indie game, and web developer building minimal software at Duc's Innovation Lab.",
    images: [
      {
        url: "/hanoi-layers/bg.jpg",
        width: 832,
        height: 1136,
        alt: "Hanoi Editorial Illustration — Nguyễn Văn Đức",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyễn Văn Đức — Mobile & Indie Game Developer",
    description:
      "Creator of Unblox 3D, Modipix, CyberSafe, Decopix, Tessera, and Grutab.",
    images: ["/hanoi-layers/bg.jpg"],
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
    <html lang="vi" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="dRDnqYlJmIUyDeb5jrw2PprrJisSDrAXeU36j1BwzAg" />
      </head>
      <body className={`${inter.variable} ${newsreader.variable} font-sans antialiased bg-white text-zinc-900 selection:bg-zinc-200 selection:text-black`}>
        <LocaleProvider>
          <div className="relative z-10">
            {children}
          </div>
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
