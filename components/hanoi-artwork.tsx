'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

// Gentle prevailing left-to-right sky breezes (rendered behind city-foreground.webp)
const SKY_BREEZES = [
  { id: 's1', top: '16%', left: '8%', w: 56, dur: 9.0, delay: 0 },
  { id: 's2', top: '21%', left: '54%', w: 72, dur: 10.5, delay: 2.2 },
  { id: 's3', top: '11%', left: '36%', w: 48, dur: 8.5, delay: 4.5 },
] as const;

// Aligned to the diagonal Red River band
const RIVER_STREAMS = [
  { id: 'r1', top: '53%', left: '9%', w: 54, dur: 4.8, delay: 0 },
  { id: 'r2', top: '48%', left: '34%', w: 66, dur: 5.4, delay: 1.2 },
  { id: 'r3', top: '43%', left: '58%', w: 56, dur: 5.0, delay: 2.4 },
  { id: 'r4', top: '39%', left: '78%', w: 44, dur: 4.6, delay: 0.7 },
] as const;

// Aligned to Hoan Kiem Lake water around Turtle Tower & The Huc Bridge
const LAKE_RIPPLES = [
  { id: 'l1', top: '72%', left: '22%', w: 36, dur: 4.6, delay: 0 },
  { id: 'l2', top: '81%', left: '34%', w: 48, dur: 5.2, delay: 1.3 },
  { id: 'l3', top: '79%', left: '58%', w: 44, dur: 4.9, delay: 0.6 },
  { id: 'l4', top: '71%', left: '74%', w: 32, dur: 4.4, delay: 2.0 },
] as const;

// Falling blossom petals drifting with the same gentle left-to-right breeze
const PETALS = [
  { id: 'p1', left: '13%', top: '69%', w: 7, h: 4.5, color: '#F6B2C0', dx: 26, dy: 68, dur: 6.8, delay: 0 },
  { id: 'p2', left: '20%', top: '74%', w: 6, h: 4, color: '#EE8FA3', dx: 32, dy: 74, dur: 7.4, delay: 1.6 },
  { id: 'p3', left: '53%', top: '59%', w: 6, h: 4, color: '#F6B2C0', dx: 22, dy: 64, dur: 6.5, delay: 2.5 },
  { id: 'p4', left: '84%', top: '64%', w: 7, h: 4.5, color: '#E86A58', dx: 18, dy: 72, dur: 7.1, delay: 0.9 },
  { id: 'p5', left: '88%', top: '69%', w: 6, h: 4, color: '#F07F6D', dx: 14, dy: 62, dur: 6.4, delay: 3.3 },
] as const;

export function HanoiArtwork() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="relative w-full aspect-[832/1136] rounded-xl overflow-hidden border border-white/[0.08] bg-[#1e1d1c] shadow-[0_24px_60px_rgba(0,0,0,0.45)] select-none"
    >
      {/* Layer 1: Clean Sky Backdrop */}
      <Image
        src="/hanoi-layers/bg.jpg"
        alt="Editorial gouache illustration of Hanoi — skyline, Nhat Tan bridge, Hoan Kiem lake, Turtle Tower, The Huc bridge, and Old Quarter"
        fill
        priority
        unoptimized
        sizes="(max-width: 1024px) 100vw, 400px"
        className="object-cover object-center"
      />

      {/* Layer 2: Unidirectional Seamless Cloud Drift (BEHIND the City Skyline) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ['0%', '100%'] }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 transform-gpu will-change-transform"
        >
          <Image
            src="/hanoi-layers/clouds.webp"
            alt=""
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-cover object-center"
          />
        </motion.div>
        {!prefersReducedMotion && (
          <motion.div
            animate={{ x: ['-100%', '0%'] }}
            transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 transform-gpu will-change-transform"
          >
            <Image
              src="/hanoi-layers/clouds.webp"
              alt=""
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover object-center"
            />
          </motion.div>
        )}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ['0%', '100%'] }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 transform-gpu will-change-transform"
        >
          <Image
            src="/hanoi-layers/cloud-left.webp"
            alt=""
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-cover object-center"
          />
        </motion.div>
        {!prefersReducedMotion && (
          <motion.div
            animate={{ x: ['-100%', '0%'] }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 transform-gpu will-change-transform"
          >
            <Image
              src="/hanoi-layers/cloud-left.webp"
              alt=""
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover object-center"
            />
          </motion.div>
        )}
      </div>

      {/* Subtle Sky Breezes (behind city towers) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {SKY_BREEZES.map((b) => (
            <motion.span
              key={b.id}
              style={{ top: b.top, left: b.left, width: b.w }}
              animate={{ x: [-20, 48], opacity: [0, 0.5, 0] }}
              transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[1.5px] rounded-full bg-[#F6F1E4]/85 transform-gpu will-change-transform"
            />
          ))}
        </div>
      )}

      {/* Layer 3: Separated City Skyline, Nhat Tan Bridge & Lower Terrain (IN FRONT of Clouds) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/hanoi-layers/city-foreground.webp"
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 100vw, 400px"
          className="object-cover object-center"
        />
      </div>

      {/* Layer 4: River Flow, Lake Ripples & Falling Petals */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {RIVER_STREAMS.map((r) => (
            <motion.span
              key={r.id}
              style={{ top: r.top, left: r.left, width: r.w, rotate: '-18deg' }}
              animate={{ x: [-14, 30], y: [4.5, -9.7], opacity: [0, 0.72, 0] }}
              transition={{ duration: r.dur, delay: r.delay, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[2px] rounded-full bg-[#F6F1E4]/80 transform-gpu will-change-transform"
            />
          ))}

          {LAKE_RIPPLES.map((l) => (
            <motion.span
              key={l.id}
              style={{ top: l.top, left: l.left, width: l.w }}
              animate={{ x: [-6, 14, -6], opacity: [0.18, 0.68, 0.18], scaleX: [0.9, 1.1, 0.9] }}
              transition={{ duration: l.dur, delay: l.delay, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-[1.8px] rounded-full bg-[#F6F1E4]/75 transform-gpu will-change-transform"
            />
          ))}

          {PETALS.map((p) => (
            <motion.span
              key={p.id}
              style={{ left: p.left, top: p.top, width: p.w, height: p.h, backgroundColor: p.color }}
              animate={{
                x: [0, p.dx * 0.45, p.dx],
                y: [0, p.dy * 0.45, p.dy],
                rotate: [0, 140, 260],
                opacity: [0, 0.92, 0.9, 0],
              }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute rounded-full transform-gpu will-change-transform"
            />
          ))}
        </div>
      )}

      {/* Layer 5: Foreground Meadow Flowers & Grass (gentle natural breeze sway) */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { skewX: [-1.4, 1.8, -1.4] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '18% 100%' }}
        className="pointer-events-none absolute inset-0 transform-gpu will-change-transform"
      >
        <Image
          src="/hanoi-layers/flowers-left.webp"
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 100vw, 400px"
          className="object-cover object-center"
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { skewX: [-1.5, 2.0, -1.5] }}
        transition={{ duration: 4.4, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '80% 100%' }}
        className="pointer-events-none absolute inset-0 transform-gpu will-change-transform"
      >
        <Image
          src="/hanoi-layers/flowers-right.webp"
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 100vw, 400px"
          className="object-cover object-center"
        />
      </motion.div>
    </motion.div>
  );
}
