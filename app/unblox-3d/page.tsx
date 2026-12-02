import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  Box,
  Crown,
  FileText,
  Layers,
  Link2,
  Rotate3d,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { UnbloxToybox } from './unblox-toybox';

export const metadata: Metadata = {
  title: 'Unblox - Tap Block Away 3D',
  description:
    'Rotate 360°, untangle golden-strapped tied cubes, and clear 20+ handcrafted 3D landmarks with zero timers. Download Unblox - Tap Block Away 3D on iOS and Android.',
  keywords: [
    'Unblox - Tap Block Away 3D',
    'Unblox 3D',
    'Tap Block Away 3D',
    'Tied Blocks Puzzle',
    '3D block puzzle game',
    'tap away puzzle iOS Android',
    "Duc's Innovation Lab",
  ],
  alternates: {
    canonical: '/unblox-3d',
  },
  openGraph: {
    type: 'website',
    url: 'https://dducnv.dev/unblox-3d',
    title: 'Unblox - Tap Block Away 3D',
    description:
      'Rotate 360°, untangle golden-strapped tied cubes, and clear 20+ handcrafted 3D landmarks with zero timers.',
    images: [
      {
        url: '/unblox-3d.png',
        width: 512,
        height: 512,
        alt: 'Unblox - Tap Block Away 3D App Icon',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Unblox - Tap Block Away 3D',
    description:
      'Tap blocks away in 360° space, untangle golden tied cubes, and relax with zero timers.',
    images: ['/unblox-3d.png'],
  },
};

const unbloxJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: 'Unblox - Tap Block Away 3D',
  alternateName: ['Unblox 3D', 'Tap Block Away 3D - Unblox'],
  description:
    'Rotate 360°, untangle golden-strapped tied cubes, and clear 20+ handcrafted 3D landmarks with zero countdown timers.',
  url: 'https://dducnv.dev/unblox-3d',
  image: 'https://dducnv.dev/unblox-3d.png',
  applicationCategory: 'GameApplication',
  genre: ['Puzzle', 'Casual', '3D Block Puzzle'],
  operatingSystem: 'iOS, Android',
  author: {
    '@type': 'Organization',
    name: "Duc's Innovation Lab",
    url: 'https://dducnv.dev',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  sameAs: [
    'https://apps.apple.com/app/tap-block-away-3d-unblox/id6827626889',
    'https://play.google.com/store/apps/details?id=com.unblox3d.game',
  ],
};

const features = [
  {
    title: 'Tied Blocks Mechanic',
    description:
      'Key cubes are physically linked by golden straps. Every connected block must have a completely clear escape path at the same time.',
    icon: Link2,
    badgeBg: 'bg-[#F59E0B]',
    iconColor: 'text-[#18181B]',
  },
  {
    title: '360° Free Turntable',
    description:
      'Spin structures smoothly from every angle to inspect hidden arrows—relax and think with zero countdown timers.',
    icon: Rotate3d,
    badgeBg: 'bg-[#38BDF8]',
    iconColor: 'text-[#18181B]',
  },
  {
    title: '20+ 3D Landmarks',
    description:
      'Conquer handcrafted spatial architectures and grand world monuments, balanced with a 3-heart challenge system.',
    icon: Layers,
    badgeBg: 'bg-[#8B5CF6]',
    iconColor: 'text-white',
  },
  {
    title: 'Skins & Leaderboards',
    description:
      'Collect stars to unlock unique 3D block skins and climb global high-combo rankings on Game Center and Google Play Games.',
    icon: Sparkles,
    badgeBg: 'bg-[#10B981]',
    iconColor: 'text-white',
  },
];

export default function Unblox3DLandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#BAE6FD] via-[#CCFBF1] to-[#A7F3D0] text-[#18181B] flex flex-col justify-between items-center p-4 md:p-8 font-sans selection:bg-[#FFC72C] selection:text-[#18181B] relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(unbloxJsonLd) }}
      />
      {/* Subtle Halftone Dot Texture matching the Unblox 3D app icon */}
      <div
        className="fixed inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: 'radial-gradient(#0F172A 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Top Navigation Bar (mirrors home_screen_overlay.dart header buttons) */}
      <header className="relative z-10 w-full max-w-4xl flex items-center justify-between py-2 mb-4">
        <Link
          href="/"
          title="Back to Portfolio"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] bg-white border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all text-xs font-black text-[#18181B] no-underline"
        >
          <ArrowLeft size={16} strokeWidth={2.6} />
          <span>dducnv.dev</span>
        </Link>

        <div className="flex items-center gap-2">
          <a
            href="#features"
            title="Game Features"
            aria-label="Game Features"
            className="w-[42px] h-[42px] rounded-[12px] bg-[#FFC72C] border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center text-[#18181B]"
          >
            <Crown size={19} strokeWidth={2.4} />
          </a>
          <Link
            href="/unblox-3d/privacy-policy"
            title="Privacy Policy"
            aria-label="Privacy Policy"
            className="w-[42px] h-[42px] rounded-[12px] bg-white border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center text-[#18181B]"
          >
            <ShieldCheck size={19} strokeWidth={2.4} />
          </Link>
          <Link
            href="/unblox-3d/term"
            title="Terms of Use"
            aria-label="Terms of Use"
            className="w-[42px] h-[42px] rounded-[12px] bg-white border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center text-[#18181B]"
          >
            <FileText size={19} strokeWidth={2.4} />
          </Link>
        </div>
      </header>

      {/* Main Hero & Interactive Toybox Section */}
      <main className="relative z-10 w-full max-w-3xl flex flex-col items-center text-center my-auto py-4">
        {/* App Icon + Title */}
        <div className="flex flex-col items-center mb-4">
          <div className="relative mb-5 group">
            <div className="w-[96px] h-[96px] sm:w-[112px] sm:h-[112px] rounded-[24px] overflow-hidden border-[2.5px] border-[#18181B] shadow-[4px_4px_0px_#18181B] bg-white transition-transform duration-200 group-hover:-translate-y-1">
              <Image
                src="/unblox-3d.png"
                alt="Unblox 3D App Icon"
                width={224}
                height={224}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-2.5 -right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] bg-[#FFC72C] border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] text-[11px] font-black text-[#18181B] rotate-3">
              <Box size={11} strokeWidth={2.8} />
              <span>3D</span>
            </div>
          </div>

          <h1
            className="text-4xl sm:text-5xl font-black tracking-[0.08em] text-[#18181B] mb-1.5"
            style={{ textShadow: '0 2px 0 rgba(255, 255, 255, 0.85)' }}
          >
            UNBLOX 3D
          </h1>
          <p className="text-xs sm:text-sm font-black uppercase tracking-[0.14em] text-[#18181B]/70 mb-2">
            Tap Block Away 3D
          </p>
          <p className="text-sm sm:text-base font-bold text-[#18181B]/80 max-w-md leading-relaxed">
            Tap blocks away in 360° space, untangle golden tied cubes, and relax with zero timers.
          </p>
        </div>

        {/* Interactive Mini-Game + Bottom Play/Download Card */}
        <UnbloxToybox />

        {/* Feature Highlights Grid */}
        <section id="features" className="w-full mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-5 bg-white rounded-[20px] border-[2.5px] border-[#18181B] shadow-[4px_4px_0px_#18181B] flex flex-col"
                >
                  <div
                    className={`w-9 h-9 rounded-[10px] ${feature.badgeBg} ${feature.iconColor} border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center mb-3`}
                  >
                    <Icon size={18} strokeWidth={2.5} />
                  </div>
                  <h2 className="text-base font-black tracking-tight text-[#18181B] mb-1.5">
                    {feature.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#18181B]/75 leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between py-6 mt-10 border-t-2 border-[#18181B]/15 text-xs font-bold text-[#18181B]/75 gap-3">
        <p>© {new Date().getFullYear()} Unblox - Tap Block Away 3D • Duc&apos;s Innovation Lab</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="hover:text-[#18181B] underline-offset-4 hover:underline">
            Home
          </Link>
          <Link
            href="/unblox-3d/privacy-policy"
            className="hover:text-[#18181B] underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/unblox-3d/term"
            className="hover:text-[#18181B] underline-offset-4 hover:underline"
          >
            Terms of Use
          </Link>
          <a
            href="mailto:contact.ducnv@gmail.com"
            className="hover:text-[#18181B] underline-offset-4 hover:underline"
          >
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
