import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Nunito, Rubik } from 'next/font/google';
import {
  ArrowLeft,
  Layers,
  Link2,
  Rotate3d,
  Sparkles,
} from 'lucide-react';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { UnbloxToybox } from './unblox-toybox';

const rubik = Rubik({
  subsets: ['latin'],
  variable: '--font-unblox-display',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-unblox-body',
  display: 'swap',
});

const APP_STORE_URL = 'https://apps.apple.com/app/tap-block-away-3d-unblox/id6827626889';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.unblox3d.game';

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
  sameAs: [APP_STORE_URL, PLAY_STORE_URL],
};

const mechanics = [
  {
    index: '01',
    title: 'Tied Blocks',
    description:
      'Pearl-white cubes bound in gold are physically linked. Every connected cube must have an unobstructed escape path at the same time.',
    icon: Link2,
    accent: true,
  },
  {
    index: '02',
    title: '360° Turntable',
    description:
      'Spin structures smoothly from any angle to inspect hidden faces and plan clean sequences with zero countdown timers.',
    icon: Rotate3d,
    accent: false,
  },
  {
    index: '03',
    title: '20+ Landmarks',
    description:
      'Solve handcrafted spatial sculptures and world monuments, paced by a deliberate 3-heart rule.',
    icon: Layers,
    accent: false,
  },
  {
    index: '04',
    title: 'Skins & Rankings',
    description:
      'Collect stars to unlock tactile block skins and climb global combo leaderboards on Game Center and Google Play Games.',
    icon: Sparkles,
    accent: false,
  },
];

export default function Unblox3DLandingPage() {
  return (
    <div
      className={`${rubik.variable} ${nunito.variable} min-h-screen bg-[#F5F7F9] text-[#121417] flex flex-col selection:bg-[#EB980C]/25 selection:text-[#121417]`}
      style={{ fontFamily: 'var(--font-unblox-body), sans-serif' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(unbloxJsonLd) }}
      />

      {/* Top Navigation */}
      <header className="w-full border-b border-[#121417]/10 bg-[#F5F7F9]/90 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-tight text-[#4B5563] hover:text-[#121417] transition-colors no-underline font-[family-name:var(--font-unblox-display)]"
          >
            <ArrowLeft size={14} strokeWidth={2.2} />
            <span>dducnv.dev</span>
          </Link>

          <nav aria-label="Legal" className="flex items-center gap-5 text-xs font-bold text-[#5B6773]">
            <Link
              href="/unblox-3d/privacy-policy"
              className="hover:text-[#121417] transition-colors no-underline"
            >
              Privacy
            </Link>
            <Link
              href="/unblox-3d/term"
              className="hover:text-[#121417] transition-colors no-underline"
            >
              Terms
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-10 sm:py-16 flex flex-col justify-center">
        {/* Asymmetric Hero: Info + Interactive 3D Specimen */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-[15px] overflow-hidden border border-[#121417]/15 shadow-sm bg-white shrink-0">
                <Image
                  src="/unblox-3d.png"
                  alt="Unblox - Tap Block Away 3D App Icon"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B6773] mb-1 font-[family-name:var(--font-unblox-display)]">
                  Duc&apos;s Innovation Lab
                </p>
                <h1 className="text-3xl sm:text-[36px] font-extrabold tracking-[-0.02em] leading-none text-[#121417] font-[family-name:var(--font-unblox-display)]">
                  Unblox 3D
                </h1>
              </div>
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7C3AED] mb-3 font-[family-name:var(--font-unblox-display)]">
              Tap Block Away 3D
            </p>

            <p className="text-[15.5px] font-semibold leading-[1.7] text-[#3F4852] mb-6 max-w-md">
              Spin 3D block puzzles around 360°, check each arrow face, and tap clear cubes away
              with no timer pressure. Gold-banded white cubes are tied together, so both need an
              open path before they can fly.
            </p>

            {/* Block Color Key matching GameColors */}
            <div className="flex flex-wrap items-center gap-4 mb-7 text-xs font-bold text-[#4B5563]">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-3.5 h-3.5 rounded-[4px] bg-[#8B5CF6] border-[1.5px] border-[#18181B]"
                />
                <span>Standard block</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-3.5 h-3.5 rounded-[4px] bg-[#F8FAFC] border-[1.5px] border-[#18181B] shadow-[inset_0_0_0_2px_#F59E0B]"
                />
                <span>Tied pair</span>
              </span>
            </div>

            {/* Store Buttons */}
            <div className="w-full grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] py-2.5 px-4 rounded-xl bg-[#121417] text-white hover:bg-[#242930] transition-colors no-underline font-[family-name:var(--font-unblox-display)]"
              >
                <FaApple className="text-xl shrink-0" />
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[10px] font-medium text-white/70 whitespace-nowrap">
                    Download on the
                  </span>
                  <span className="text-sm font-bold tracking-tight whitespace-nowrap">
                    App Store
                  </span>
                </div>
              </a>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] py-2.5 px-4 rounded-xl bg-white text-[#121417] border border-[#121417]/20 hover:border-[#121417]/45 transition-colors no-underline font-[family-name:var(--font-unblox-display)]"
              >
                <FaGooglePlay className="text-lg shrink-0" />
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[10px] font-medium text-[#5B6773] whitespace-nowrap">
                    Get it on
                  </span>
                  <span className="text-sm font-bold tracking-tight whitespace-nowrap">
                    Google Play
                  </span>
                </div>
              </a>
            </div>

            {/* Compact Spec Line */}
            <div className="w-full mt-7 pt-5 border-t border-[#121417]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-[#5B6773]">
              <span>iOS &amp; Android</span>
              <span aria-hidden="true">·</span>
              <span>20+ Landmarks</span>
              <span aria-hidden="true">·</span>
              <span>Zero Timers</span>
            </div>
          </div>

          <div className="lg:col-span-7 w-full">
            <UnbloxToybox />
          </div>
        </section>

        {/* Mechanics Specification Strip */}
        <section id="features" className="mt-14 sm:mt-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B6773] font-[family-name:var(--font-unblox-display)]">
              Core Mechanics
            </h2>
            <span className="text-xs font-bold text-[#84909C] font-[family-name:var(--font-unblox-display)]">
              01 · 04
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DCE2E9] border border-[#DCE2E9] rounded-2xl overflow-hidden">
            {mechanics.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.index} className="bg-white p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs font-bold text-[#84909C] font-[family-name:var(--font-unblox-display)]">
                        {item.index}
                      </span>
                      <Icon
                        size={16}
                        strokeWidth={2}
                        className={item.accent ? 'text-[#B46906]' : 'text-[#121417]/65'}
                      />
                    </div>
                    <h3 className="text-base font-bold tracking-tight text-[#121417] mb-2 font-[family-name:var(--font-unblox-display)]">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] font-semibold leading-[1.6] text-[#5B6773]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#121417]/10 mt-8">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#5B6773]">
          <p>© {new Date().getFullYear()} Unblox 3D · Duc&apos;s Innovation Lab</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/" className="hover:text-[#121417] transition-colors">
              Home
            </Link>
            <Link href="/unblox-3d/privacy-policy" className="hover:text-[#121417] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/unblox-3d/term" className="hover:text-[#121417] transition-colors">
              Terms of Use
            </Link>
            <a href="mailto:contact.ducnv@gmail.com" className="hover:text-[#121417] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
