import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Phren — Breath, Meditation & Sleep',
  description:
    'Offline-first Swiss Editorial breathwork, meditation, and sleep sound companion by Duc\'s Innovation Lab.',
  alternates: {
    canonical: '/app/phren',
  },
};

export default function PhrenPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#000000] px-6 sm:px-10 py-14 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between border-b border-black pb-4 mb-10 text-xs uppercase tracking-[0.16em] text-zinc-600">
          <Link href="/" className="hover:text-black transition-colors">
            ← dducnv.dev
          </Link>
          <span>PHREN · 01</span>
        </div>

        <h1 className="font-serif-editorial text-4xl sm:text-5xl tracking-tight leading-tight mb-5">
          Phren
        </h1>
        <p className="text-lg text-zinc-700 leading-relaxed mb-10">
          Breathwork, quiet sitting meditation, and clinical-grade continuous sleep
          soundscapes. Built to stay calm, private, and 100% offline on your
          device.
        </p>

        <section className="border-t border-zinc-200 pt-8 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-zinc-500 mb-2">
              01 · Breathwork
            </div>
            <p className="text-sm text-zinc-700 leading-relaxed">
              Paced nasal breathing, physiological sigh, pulmonary rehab cues,
              and custom multi-round retention timers.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-zinc-500 mb-2">
              02 · Meditation
            </div>
            <p className="text-sm text-zinc-700 leading-relaxed">
              Minimalist sitting timer with synthesized Tibetan singing bowl
              cues and local practice logs.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-zinc-500 mb-2">
              03 · Sleep Audio
            </div>
            <p className="text-sm text-zinc-700 leading-relaxed">
              Gapless 44.1 kHz stereo sound mixing combining procedural DSP
              noise beds with openly licensed field recordings.
            </p>
          </div>
        </section>

        <section className="border-t border-zinc-200 pt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold mb-1">
              Credits, Sound Sources & Licenses
            </h2>
            <p className="text-sm text-zinc-600">
              Full attributions for CC BY 4.0 field recordings, DSP math
              references, and open-source packages used in Phren.
            </p>
          </div>
          <Link
            href="/app/phren/credits"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
          >
            View Credits →
          </Link>
        </section>
      </div>
    </main>
  );
}
