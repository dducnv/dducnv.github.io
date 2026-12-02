'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Moon, Sun } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

type HanoiTimeMood = 'day' | 'night';

function getHanoiMood(date = new Date()): HanoiTimeMood {
  const hourStr = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: 'numeric',
    hour12: false,
  }).format(date);
  const hour = Number(hourStr);
  return hour >= 18 || hour < 6 ? 'night' : 'day';
}

// Gentle prevailing left-to-right sky breezes (behind city-foreground)
const SKY_BREEZES = [
  { id: 's1', top: '16%', left: '8%', w: 56, dur: 9.0, delay: 0 },
  { id: 's2', top: '21%', left: '54%', w: 72, dur: 10.5, delay: 2.2 },
  { id: 's3', top: '11%', left: '36%', w: 48, dur: 8.5, delay: 4.5 },
] as const;

// Small swallows gliding behind Lotte spire & above Nhat Tan Bridge
const BIRDS = [
  { id: 'b1', top: '14%', dxOffset: 0, scale: 1, delay: 0 },
  { id: 'b2', top: '16.5%', dxOffset: -22, scale: 0.85, delay: 0.4 },
  { id: 'b3', top: '15.2%', dxOffset: -42, scale: 0.78, delay: 0.8 },
  { id: 'b4', top: '18.2%', dxOffset: -58, scale: 0.72, delay: 1.1 },
] as const;

// Aligned to the diagonal Red River band
const RIVER_STREAMS = [
  { id: 'r1', top: '53%', left: '9%', w: 54, dur: 4.8, delay: 0 },
  { id: 'r2', top: '48%', left: '34%', w: 66, dur: 5.4, delay: 1.2 },
  { id: 'r3', top: '43%', left: '58%', w: 56, dur: 5.0, delay: 2.4 },
  { id: 'r4', top: '39%', left: '78%', w: 44, dur: 4.6, delay: 0.7 },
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
  const [mood, setMood] = useState<HanoiTimeMood>('day');
  const [manualOverride, setManualOverride] = useState<HanoiTimeMood | null>(null);

  useEffect(() => {
    const syncMood = () => setMood(getHanoiMood());
    syncMood();
    const timer = window.setInterval(syncMood, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const activeMood = manualOverride ?? mood;
  const isNight = activeMood === 'night';
  const suffix = isNight ? '-night' : '';

  const bgSrc = `/hanoi-layers/bg${suffix}.jpg`;
  const cloudsSrc = `/hanoi-layers/clouds${suffix}.webp`;
  const cloudLeftSrc = `/hanoi-layers/cloud-left${suffix}.webp`;
  const citySrc = `/hanoi-layers/city-foreground${suffix}.webp`;
  const flowersLeftSrc = `/hanoi-layers/flowers-left${suffix}.webp`;
  const flowersRightSrc = `/hanoi-layers/flowers-right${suffix}.webp`;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="group relative w-full aspect-[832/1136] rounded-xl overflow-hidden  bg-[#1e1d1c] select-none"
    >
      {/* Layer 1: Sky Backdrop (Day sky or Indigo Starry Night sky with Crescent Moon) */}
      <Image
        src={bgSrc}
        alt="Editorial gouache illustration of Hanoi — skyline, Nhat Tan bridge, Hoan Kiem lake, Turtle Tower, The Huc bridge, and Old Quarter"
        fill
        priority
        unoptimized
        sizes="(max-width: 1024px) 100vw, 400px"
        className="object-cover object-center"
      />

      {/* Layer 2A: Unidirectional Seamless Cloud Drift (BEHIND City Skyline) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.88]"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ['0%', '100%'] }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 transform-gpu will-change-transform"
        >
          <Image
            src={cloudsSrc}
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
              src={cloudsSrc}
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
            src={cloudLeftSrc}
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
              src={cloudLeftSrc}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover object-center"
            />
          </motion.div>
        )}
      </div>

      {/* Layer 2B: Sky Breezes & Migrating Swallows (behind city towers) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {SKY_BREEZES.map((b) => (
            <motion.span
              key={b.id}
              style={{ top: b.top, left: b.left, width: b.w }}
              animate={{ x: [-20, 48], opacity: isNight ? [0, 0.3, 0] : [0, 0.5, 0] }}
              transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[1.5px] rounded-full bg-[#F6F1E4]/85 transform-gpu will-change-transform"
            />
          ))}

          {!isNight &&
            BIRDS.map((bird) => (
              <motion.svg
                key={bird.id}
                viewBox="0 0 18 10"
                style={{
                  top: bird.top,
                  left: 0,
                  width: 16 * bird.scale,
                  height: 9 * bird.scale,
                }}
                initial={{ x: -40 + bird.dxOffset, y: 0, opacity: 0 }}
                animate={{
                  x: [bird.dxOffset - 40, 470 + bird.dxOffset],
                  y: [0, -10, 4, -8, 0],
                  opacity: [0, 0.72, 0.72, 0],
                }}
                transition={{
                  duration: 32,
                  delay: bird.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute transform-gpu will-change-transform"
              >
                <motion.path
                  d="M1 7 Q5 2 9 6 Q13 2 17 7"
                  fill="none"
                  stroke="#3E5863"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  animate={{
                    d: [
                      'M1 7 Q5 2 9 6 Q13 2 17 7',
                      'M1 4 Q5 7 9 6 Q13 7 17 4',
                      'M1 7 Q5 2 9 6 Q13 2 17 7',
                    ],
                  }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.svg>
            ))}
        </div>
      )}

      {/* Layer 3: City Skyline, Nhat Tan Bridge & Lower Terrain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={citySrc}
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 100vw, 400px"
          className="object-cover object-center"
        />
      </div>

      {/* Layer 4: River Flow & Falling Petals */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {RIVER_STREAMS.map((r) => (
            <motion.span
              key={r.id}
              style={{ top: r.top, left: r.left, width: r.w, rotate: '-18deg' }}
              animate={{
                x: [-14, 30],
                y: [4.5, -9.7],
                opacity: isNight ? [0, 0.48, 0] : [0, 0.72, 0],
              }}
              transition={{ duration: r.dur, delay: r.delay, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[2px] rounded-full bg-[#F6F1E4]/80 transform-gpu will-change-transform"
            />
          ))}

          {PETALS.map((p) => (
            <motion.span
              key={p.id}
              style={{
                left: p.left,
                top: p.top,
                width: p.w,
                height: p.h,
                backgroundColor: p.color,
              }}
              animate={{
                x: [0, p.dx * 0.45, p.dx],
                y: [0, p.dy * 0.45, p.dy],
                rotate: [0, 140, 260],
                opacity: isNight ? [0, 0.68, 0.65, 0] : [0, 0.92, 0.9, 0],
              }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute rounded-full transform-gpu will-change-transform"
            />
          ))}
        </div>
      )}

      {/* Layer 5: Foreground Meadow Flowers & Grass */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { skewX: [-1.4, 1.8, -1.4] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '18% 100%' }}
        className="pointer-events-none absolute inset-0 transform-gpu will-change-transform"
      >
        <Image
          src={flowersLeftSrc}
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
          src={flowersRightSrc}
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 100vw, 400px"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Subtle Hover Day / Night Preview Toggle */}
      <button
        type="button"
        onClick={() => setManualOverride(isNight ? 'day' : 'night')}
        aria-label={isNight ? 'Switch to day illustration' : 'Switch to night illustration'}
        title={isNight ? 'Day' : 'Night'}
        className="opacity-0 group-hover:opacity-90 focus:opacity-95 transition-opacity absolute top-3 right-3 w-7 h-7 rounded-full bg-[#161616]/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#ededed] hover:bg-[#161616]/85 cursor-pointer"
      >
        {isNight ? <Sun size={13} /> : <Moon size={13} />}
      </button>
    </motion.div>
  );
}
