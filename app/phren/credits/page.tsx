import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Phren — Credits & Licenses',
  description:
    'Audio attributions, CC BY 4.0 licenses, procedural DSP references, and open-source acknowledgments for Phren.',
  alternates: {
    canonical: '/app/phren/credits',
  },
};

type SoundCredit = {
  channel: string;
  title: string;
  author: string;
  sourceUrl: string;
  authorUrl: string;
  license: string;
  licenseUrl: string;
  notes: string;
};

const soundCredits: SoundCredit[] = [
  {
    channel: 'Soft Rain',
    title: 'rain ambience',
    author: 'alex36917',
    sourceUrl: 'https://freesound.org/s/524605/',
    authorUrl: 'https://freesound.org/people/alex36917/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified for Phren: trimmed clean 35s segment, constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-21.5 dBFS mean), encoded to 44.1 kHz stereo AAC (.m4a). Curated via Blankie sound credits.',
  },
  {
    channel: 'Ocean Waves',
    title: 'oceanwavescrushing.wav',
    author: 'Luftrum',
    sourceUrl: 'https://freesound.org/s/48412/',
    authorUrl: 'https://freesound.org/people/Luftrum/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified for Phren: trimmed clean 39s segment, constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-20.9 dBFS mean), encoded to 44.1 kHz stereo AAC (.m4a). Curated via Blankie sound credits.',
  },
  {
    channel: 'Velvet',
    title: 'Soothing Ambient for Sleep',
    author: 'Matio888',
    sourceUrl: 'https://freesound.org/s/796299/',
    authorUrl: 'https://freesound.org/people/Matio888/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified for Phren: trimmed clean 38s segment, constant-power (sin/cos) loop crossfade, loudness normalized (-21.2 dBFS mean), encoded to 44.1 kHz stereo AAC (.m4a). Curated via Blankie sound credits.',
  },
  {
    channel: 'Warmth',
    title: 'Calm Atmospheric Music for Film',
    author: 'Matio888',
    sourceUrl: 'https://freesound.org/s/797706/',
    authorUrl: 'https://freesound.org/people/Matio888/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified for Phren: trimmed clean 38s segment, constant-power (sin/cos) loop crossfade, loudness normalized (-21.2 dBFS mean), encoded to 44.1 kHz stereo AAC (.m4a). Curated via Blankie sound credits.',
  },
  {
    channel: 'Forest Stream (Plus)',
    title: 'stream2.wav',
    author: 'gluckose',
    sourceUrl: 'https://freesound.org/people/gluckose/sounds/333987/',
    authorUrl: 'https://freesound.org/people/gluckose/',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    notes:
      'Modified for Phren: trimmed steady 36s segment (from 45s), 4s constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-21.2 dBFS mean, -3.0 dBFS peak), encoded to 44.1 kHz stereo 128 kbps AAC (.m4a). License verified on Freesound 2026-12-20.',
  },
  {
    channel: 'Pine Forest (Plus)',
    title: 'Wind_pine.wav',
    author: 'sinewave1kHz',
    sourceUrl: 'https://freesound.org/people/sinewave1kHz/sounds/202989/',
    authorUrl: 'https://freesound.org/people/sinewave1kHz/',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    notes:
      'Modified for Phren: trimmed steady 38s segment (from 40s), 4s constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-21.2 dBFS mean, -4.5 dBFS peak), encoded to 44.1 kHz stereo 128 kbps AAC (.m4a). License verified on Freesound 2026-12-20.',
  },
  {
    channel: 'Woodstove (Plus)',
    title: 'Woodstove',
    author: 'NPS & MSU Acoustic Atlas',
    sourceUrl:
      'https://www.nps.gov/media/video/view.htm?id=1E69FA23-BC88-460E-8EFD-8D3BA8B06C53',
    authorUrl: 'https://www.nps.gov/',
    license: 'Public Domain Mark 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    notes:
      'Modified for Phren: trimmed 32s segment, 4s constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-23.1 dBFS mean, -3.0 dBFS peak), encoded to 44.1 kHz stereo 128 kbps AAC (.m4a). License verified on nps.gov 2026-12-20.',
  },
  {
    channel: 'Morning Birds (Plus)',
    title: 'WoodThrushinMorningShawneeForestMay272012.wav',
    author: 'kvgarlic',
    sourceUrl: 'https://freesound.org/people/kvgarlic/sounds/156826/',
    authorUrl: 'https://freesound.org/people/kvgarlic/',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    notes:
      'Modified for Phren: trimmed steady 38s segment (from 6s), 4s constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-21.2 dBFS mean, -3.0 dBFS peak), encoded to 44.1 kHz stereo 128 kbps AAC (.m4a). License verified on Freesound 2026-12-20.',
  },
  {
    channel: 'Deep Meditation (Plus)',
    title: 'Soothing Ambient Sound for Meditation',
    author: 'Matio888',
    sourceUrl: 'https://freesound.org/people/Matio888/sounds/797916/',
    authorUrl: 'https://freesound.org/people/Matio888/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified for Phren: trimmed steady 38s segment (from 96s), 4s constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-21.2 dBFS mean, -4.6 dBFS peak), encoded to 44.1 kHz stereo 128 kbps AAC (.m4a). License verified on Freesound 2026-12-20.',
  },
  {
    channel: 'Deep Calm (Plus)',
    title: 'Deep Relaxation Soundscape',
    author: 'Matio888',
    sourceUrl: 'https://freesound.org/people/Matio888/sounds/795901/',
    authorUrl: 'https://freesound.org/people/Matio888/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified for Phren: trimmed steady 38s segment (from 30s), 4s constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-21.2 dBFS mean, -5.8 dBFS peak), encoded to 44.1 kHz stereo 128 kbps AAC (.m4a). License verified on Freesound 2026-12-20.',
  },
  {
    channel: 'Stillness (Plus)',
    title: 'Calm Ambient Soundscape for Projects',
    author: 'Matio888',
    sourceUrl: 'https://freesound.org/people/Matio888/sounds/797701/',
    authorUrl: 'https://freesound.org/people/Matio888/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified for Phren: trimmed steady 38s segment (from 67s), 4s constant-power (sin/cos) loop crossfade, loudness normalized and soft-limited (-21.2 dBFS mean, -7.3 dBFS peak), encoded to 44.1 kHz stereo 128 kbps AAC (.m4a). License verified on Freesound 2026-12-20.',
  },
];

const proceduralAudio = [
  {
    name: 'White Noise · Pink Noise · Brown Noise · Green Noise',
    detail:
      'Generated procedurally on-device in 44.1 kHz decorrelated stereo PCM via PhrenDspSynth: pseudo-Gaussian white noise with 12 dB/oct RBJ low-pass (<9.8 kHz); Paul Kellet 7-pole refined pink-noise filter (±0.05 dB) with Voss-McCartney fallback; 1/f² Brownian integrator (18 Hz) with 26 Hz RBJ high-pass; warm mid-band Green Noise (160 Hz–1.8 kHz RBJ-shaped 1/f pink base).',
  },
  {
    name: 'Breathwork Cues & Tibetan Singing Bowl',
    detail:
      'Synthesized procedurally on-device (PhrenDspSynth) with smooth envelope ramps and harmonic series (256 / 512 / 768 Hz).',
  },
];

const packages = [
  'Flutter (BSD-3-Clause)',
  'provider (MIT)',
  'sqflite (BSD-2-Clause)',
  'audioplayers (MIT)',
  'audio_service (MIT)',
  'audio_session (MIT)',
  'wakelock_plus (BSD-3-Clause)',
  'intl (BSD-3-Clause)',
  'clock (Apache-2.0)',
  'path (BSD-3-Clause)',
  'material_ui (MIT)',
];

export default function PhrenCreditsPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#000000] px-6 sm:px-10 py-14 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between border-b border-black pb-4 mb-10 text-xs uppercase tracking-[0.16em] text-zinc-600">
          <Link href="/phren" className="hover:text-black transition-colors">
            ← PHRĒN
          </Link>
          <span>CREDITS & LICENSES</span>
        </div>

        <header className="mb-12">
          <h1 className="font-serif-editorial text-4xl sm:text-5xl tracking-tight leading-tight mb-4">
            Made with open audio & transparent science.
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed">
            Phren respects creators and evidence. Every third-party audio track,
            procedural DSP reference, and open-source dependency bundled in the
            app is documented below.
          </p>
        </header>

        {/* Sound Credits */}
        <section className="border-t border-black pt-8 mb-12">
          <h2 className="text-xs uppercase tracking-[0.16em] text-zinc-500 mb-6">
            01 · Field Recording Credits
          </h2>
          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {soundCredits.map((item) => (
              <div key={item.channel} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-lg font-semibold">{item.channel}</span>
                  <a
                    href={item.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-zinc-300 text-zinc-700 hover:border-black hover:text-black transition-colors"
                  >
                    {item.license}
                  </a>
                </div>
                <p className="text-sm text-zinc-800 mb-1.5">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-zinc-400 hover:decoration-black"
                  >
                    {item.title}
                  </a>{' '}
                  · by{' '}
                  <a
                    href={item.authorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-zinc-400 hover:decoration-black"
                  >
                    {item.author}
                  </a>
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {item.notes}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Procedural DSP Audio */}
        <section className="border-t border-black pt-8 mb-12">
          <h2 className="text-xs uppercase tracking-[0.16em] text-zinc-500 mb-6">
            02 · On-Device Procedural Audio & DSP References
          </h2>
          <div className="space-y-5">
            {proceduralAudio.map((item) => (
              <div key={item.name}>
                <h3 className="text-base font-semibold mb-1">{item.name}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
            <p className="text-xs text-zinc-500 leading-relaxed pt-2">
              DSP literature references: Robin Whittle&apos;s Pink Noise DSP
              archive (firstpr.com.au/dsp/pink-noise/), Robert Bristow-Johnson
              Audio EQ Cookbook, and GRAME Faust{' '}
              <code className="font-mono">noises.lib</code>. Sound curation
              and iOS <code className="font-mono">AVAudioEngine</code> mix
              inspiration acknowledged from{' '}
              <a
                href="https://blankie.rest/credits/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-zinc-400 hover:decoration-black"
              >
                Blankie
              </a>
              .
            </p>
          </div>
        </section>

        {/* Open Source Packages */}
        <section className="border-t border-black pt-8 mb-12">
          <h2 className="text-xs uppercase tracking-[0.16em] text-zinc-500 mb-4">
            03 · Open-Source Software Libraries
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-zinc-700 font-mono">
            {packages.map((pkg) => (
              <li key={pkg}>{pkg}</li>
            ))}
          </ul>
        </section>

        {/* Safety & Non-Medical Notice */}
        <section className="border-t border-zinc-200 pt-8 text-xs text-zinc-500 leading-relaxed space-y-2">
          <p>
            <strong>Non-Medical Disclaimer:</strong> Phren is a self-care
            companion for guided breathing, mindfulness, and sleep comfort. It
            is not a medical device and does not diagnose, treat, cure, or
            prevent any medical condition.
          </p>
          <p>
            <strong>Privacy:</strong> Phren works 100% offline. Practice logs,
            custom mixes, and settings remain strictly on your device.
          </p>
          <p className="pt-2">
            Maintained by{' '}
            <Link
              href="/"
              className="underline underline-offset-4 decoration-zinc-400 hover:text-black"
            >
              Nguyễn Văn Đức — Duc&apos;s Innovation Lab
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
