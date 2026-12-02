import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  ArrowRight,
  Brush,
  Camera,
  Crop,
  ImagePlus,
  Layers,
  LayoutGrid,
  Printer,
  Quote,
  ShieldCheck,
  Sparkles,
  Sticker,
  Wand2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Decopix: Creative Photo Studio, Doodle Borders & Retro Print',
  description:
    'Transform your photos with Neo-Brutalism aesthetics, doodle borders along curves, retro instant print, digicam timestamps, and smart palette frames. 100% on-device privacy.',
  keywords: [
    'Decopix',
    'Photo Frame',
    'Collage Maker',
    'PFP Maker',
    'Doodle Borders',
    "Duc's Innovation Lab",
  ],
  alternates: {
    canonical: '/decopix',
  },
  openGraph: {
    type: 'website',
    url: 'https://dducnv.dev/decopix',
    title: 'Decopix: Creative Photo Studio, Doodle Borders & Retro Print',
    description:
      'Creative photo frame, collage, and PFP studio with 100% on-device privacy.',
    images: [{ url: '/decopix.png', width: 512, height: 512, alt: 'Decopix App Icon' }],
  },
  twitter: {
    card: 'summary',
    title: 'Decopix: Creative Photo Studio, Doodle Borders & Retro Print',
    description:
      'Creative photo frame, collage, and PFP studio with 100% on-device privacy.',
    images: ['/decopix.png'],
  },
};

const TOOLKIT_CHIPS = [
  { label: 'Sticker', color: 'bg-[#FFE600]', icon: Sticker },
  { label: 'Retro Print', color: 'bg-[#FF70A6]', icon: Printer },
  { label: 'Aesthetic Frame', color: 'bg-[#70D6FF]', icon: Crop },
  { label: 'Canvas Studio', color: 'bg-[#D4FF00]', icon: Layers },
] as const;

const STUDIO_FEATURES = [
  {
    title: 'Doodle Borders & Stickers',
    description:
      'Wrap custom doodles, wavy paths, and vector stamps cleanly along photo edges and curves.',
    accent: 'bg-[#FFE600]',
    shadow: 'shadow-[4px_4px_0px_#FFE600]',
    icon: Brush,
  },
  {
    title: 'Retro Print & Timestamps',
    description:
      'Instant polaroid framing, film grain, halftone textures, and classic digicam LED date stamps.',
    accent: 'bg-[#FF70A6]',
    shadow: 'shadow-[4px_4px_0px_#FF70A6]',
    icon: Camera,
  },
  {
    title: 'Smart Palette & Frames',
    description:
      'Automatic palette extraction from your photo paired with crisp pop borders and hard drop shadows.',
    accent: 'bg-[#70D6FF]',
    shadow: 'shadow-[4px_4px_0px_#70D6FF]',
    icon: Wand2,
  },
  {
    title: '100% On-Device & Private',
    description:
      'Zero cloud uploads. All rendering runs locally on your device hardware with maximum privacy.',
    accent: 'bg-[#D4FF00]',
    shadow: 'shadow-[4px_4px_0px_#D4FF00]',
    icon: ShieldCheck,
  },
] as const;

export default function DecopixLandingPage() {
  return (
    <div className="min-h-screen bg-[#121214] text-white flex flex-col font-sans selection:bg-[#FFE600] selection:text-black relative overflow-x-hidden">
      {/* Neo Studio Subtle Grid & Pop Glow Backdrop (mirrors NeoStudioBackground) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute -top-28 -left-24 w-96 h-96 bg-[#FFE600]/10 rounded-full blur-[110px]" />
        <div className="absolute top-1/2 -right-28 w-96 h-96 bg-[#FF70A6]/10 rounded-full blur-[110px]" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-[#70D6FF]/10 rounded-full blur-[110px]" />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1E1E24] text-white text-xs font-extrabold border-2 border-black rounded-lg shadow-[2px_2px_0px_#000000] hover:bg-[#27272f] transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={2.6} />
            <span>dducnv</span>
          </Link>
          <span className="px-2.5 py-1 bg-[#FFE600] text-black font-black text-[11px] uppercase tracking-wider border-2 border-black rounded-lg shadow-[2px_2px_0px_#000000]">
            DECOPIX STUDIO
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#D4FF00] text-black font-black text-[10px] uppercase tracking-wider border-2 border-black rounded-lg shadow-[2px_2px_0px_#000000]">
            <span className="w-1.5 h-1.5 rounded-full bg-black" />
            <span>READY</span>
          </span>
        </div>

        <nav className="flex items-center gap-4 text-xs font-bold text-zinc-400">
          <Link
            href="/decopix/privacy-policy"
            className="hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            Privacy
          </Link>
          <Link
            href="/decopix/terms-of-service"
            className="hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            Terms
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow w-full max-w-5xl mx-auto px-5 sm:px-8 py-6 sm:py-10">
        {/* Studio Subtitle */}
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/60 mb-6">
          CANVAS • BORDER • RETRO PRINT
        </p>

        {/* Asymmetric 2-Column Neo-Brutalism Grid (mirrors home_screen.dart tablet layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column (6 cols): Main Hero Viewfinder Card + Store CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Layered Offset Card */}
            <div className="relative">
              {/* Physical Offset Layer Behind */}
              <div
                aria-hidden="true"
                className="absolute top-2 left-2 -right-2 -bottom-2 bg-[#FFE600] rounded-[22px] border-[3px] border-black"
              />

              {/* Main White Viewfinder Card */}
              <div className="relative bg-white text-black rounded-[22px] border-[3px] border-black shadow-[5px_5px_0px_#000000] p-5 sm:p-7">
                {/* Tilted Top Sticker Badge */}
                <div className="absolute -top-3.5 right-6 rotate-[2.5deg] inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF70A6] text-black border-2 border-black rounded-lg shadow-[2.5px_2.5px_0px_#000000] text-[11px] font-black tracking-wider uppercase">
                  <Sparkles size={12} strokeWidth={2.8} />
                  <span>NEW CANVAS</span>
                </div>

                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-2 mb-7">
                  <span className="px-2.5 py-1 bg-[#D8B4FE] text-black text-[10px] font-black uppercase tracking-wider border-[1.5px] border-black rounded-md">
                    CANVAS
                  </span>
                  <span className="px-2.5 py-1 bg-[#121214] text-white text-[10px] font-extrabold uppercase tracking-wider border-[1.5px] border-black rounded-md">
                    BORDER &amp; PRINT
                  </span>
                </div>

                {/* Center Brand Identity + Viewfinder Circle */}
                <div className="flex flex-col items-center text-center py-2">
                  <div className="relative mb-5">
                    <div className="w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] rounded-[24px] overflow-hidden border-[3px] border-black shadow-[4px_4px_0px_#000000] bg-[#FFE600]">
                      <Image
                        src="/decopix.png"
                        alt="Decopix App Icon"
                        width={232}
                        height={232}
                        className="w-full h-full object-cover"
                        priority
                      />
                    </div>
                    <div className="absolute -bottom-2.5 -right-2.5 w-9 h-9 rounded-full bg-[#FFE600] border-[2.5px] border-black shadow-[2.5px_2.5px_0px_#000000] flex items-center justify-center text-black">
                      <ImagePlus size={18} strokeWidth={2.5} />
                    </div>
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-black mb-2">
                    Decopix
                  </h1>
                  <p className="text-sm sm:text-base text-black/70 font-bold max-w-md leading-relaxed mb-7">
                    Creative photo studio for Neo-Brutalism frames, curved doodle borders, retro instant prints, and digicam timestamps.
                  </p>

                  {/* Store Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3.5 w-full max-w-md">
                    <a
                      href="https://apps.apple.com/app/decopix/id6758265582"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-3 px-5 py-3 bg-[#FFE600] text-black font-black border-[2.5px] border-black rounded-xl shadow-[4px_4px_0px_#000000] hover:shadow-[2px_2px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all no-underline"
                    >
                      <Image
                        src="/icon/apple_logo.svg"
                        alt="Apple logo"
                        width={22}
                        height={22}
                        className="w-5 h-5"
                      />
                      <div className="flex flex-col text-left leading-tight">
                        <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">
                          Download on
                        </span>
                        <span className="text-sm font-black tracking-tight">
                          App Store
                        </span>
                      </div>
                    </a>

                    <a
                      href="https://play.google.com/store/apps/details?id=com.ducinnovalab.decopix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-3 px-5 py-3 bg-[#70D6FF] text-black font-black border-[2.5px] border-black rounded-xl shadow-[4px_4px_0px_#000000] hover:shadow-[2px_2px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all no-underline"
                    >
                      <Image
                        src="/icon/android_logo.svg"
                        alt="Google Play logo"
                        width={22}
                        height={22}
                        className="w-5 h-5"
                      />
                      <div className="flex flex-col text-left leading-tight">
                        <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">
                          Get it on
                        </span>
                        <span className="text-sm font-black tracking-tight">
                          Google Play
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Collage Studio, Story Studio & Creative Toolkit */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Collage Studio Action Card */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute top-1.5 left-1.5 -right-1.5 -bottom-1.5 bg-[#FFE600] rounded-[22px] border-[3px] border-black"
              />
              <div className="relative bg-[#70D6FF] text-black rounded-[22px] border-[3px] border-black shadow-[4px_4px_0px_#000000] px-4 py-4 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#D8B4FE] border-2 border-black shadow-[2px_2px_0px_#000000] flex items-center justify-center shrink-0">
                  <LayoutGrid size={22} strokeWidth={2.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-black rounded-md text-[9px] font-black tracking-wider uppercase mb-1">
                    <Sparkles size={9} strokeWidth={2.8} />
                    <span>COLLAGE STUDIO</span>
                  </span>
                  <h2 className="text-sm font-black tracking-wide uppercase">
                    PHOTO COLLAGE
                  </h2>
                  <p className="text-[11px] font-bold text-black/75 leading-snug">
                    Mix multiple photos in 64 grid &amp; diagonal frames
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-white border-2 border-black shadow-[2px_2px_0px_#000000] flex items-center justify-center shrink-0">
                  <ArrowRight size={16} strokeWidth={2.6} />
                </div>
              </div>
            </div>

            {/* Story Studio Action Card */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute top-1.5 left-1.5 -right-1.5 -bottom-1.5 bg-[#FF70A6] rounded-[22px] border-[3px] border-black"
              />
              <div className="relative bg-[#00BFA5] text-white rounded-[22px] border-[3px] border-black shadow-[4px_4px_0px_#000000] px-4 py-4 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#FFE600] text-black border-2 border-black shadow-[2px_2px_0px_#000000] flex items-center justify-center shrink-0">
                  <Quote size={22} strokeWidth={2.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white text-black border border-black rounded-md text-[9px] font-black tracking-wider uppercase mb-1">
                    <Sparkles size={9} strokeWidth={2.8} />
                    <span>STORY STUDIO</span>
                  </span>
                  <h2 className="text-sm font-black tracking-wide uppercase text-white">
                    STORY &amp; QUOTE
                  </h2>
                  <p className="text-[11px] font-bold text-white/90 leading-snug">
                    Design aesthetic quotes &amp; social story posts
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000000] flex items-center justify-center shrink-0">
                  <ArrowRight size={16} strokeWidth={2.6} />
                </div>
              </div>
            </div>

            {/* Creative Toolkit Card (mirrors _buildStudioFeaturesCard) */}
            <div className="bg-[#1E1E24] rounded-[22px] border-[3px] border-black shadow-[4px_4px_0px_#000000] p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#70D6FF] text-black text-[10px] font-black uppercase tracking-wider border-[1.5px] border-black rounded-md">
                  <Sparkles size={10} strokeWidth={2.8} />
                  <span>CREATIVE TOOLKIT</span>
                </span>
                <LayoutGrid size={16} className="text-white/80" />
              </div>
              <div className="flex flex-wrap gap-2.5">
                {TOOLKIT_CHIPS.map(({ label, color, icon: Icon }) => (
                  <span
                    key={label}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${color} text-black text-xs font-extrabold border-2 border-black rounded-xl shadow-[2px_2px_0px_#000000]`}
                  >
                    <Icon size={14} strokeWidth={2.5} />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Studio Capabilities Grid (Icons only, zero emojis) */}
        <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDIO_FEATURES.map(({ title, description, accent, shadow, icon: Icon }) => (
            <div
              key={title}
              className={`p-4 bg-[#1E1E24] border-2 border-black rounded-2xl ${shadow} flex flex-col`}
            >
              <div
                className={`w-9 h-9 rounded-xl ${accent} border-2 border-black flex items-center justify-center text-black mb-3 shadow-[2px_2px_0px_#000000]`}
              >
                <Icon size={18} strokeWidth={2.5} />
              </div>
              <h3 className="font-black text-sm text-white mb-1">{title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 py-6 mt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-3">
        <p>
          © {new Date().getFullYear()} Decopix • Duc&apos;s Innovation Lab. All rights reserved.
        </p>
        <div className="flex gap-4">
          <Link
            href="/decopix/privacy-policy"
            className="hover:text-zinc-300 transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/decopix/terms-of-service"
            className="hover:text-zinc-300 transition-colors"
          >
            Terms of Service
          </Link>
          <a
            href="mailto:contact.ducnv@gmail.com"
            className="hover:text-zinc-300 transition-colors"
          >
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
