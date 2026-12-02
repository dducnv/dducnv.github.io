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

// Small swallows gliding behind Lotte spire & above Nhat Tan Bridge
const BIRDS = [
  { id: 'b1', top: '14%', dxOffset: 0, scale: 1, delay: 0 },
  { id: 'b2', top: '16.5%', dxOffset: -22, scale: 0.85, delay: 0.4 },
  { id: 'b3', top: '15.2%', dxOffset: -42, scale: 0.78, delay: 0.8 },
  { id: 'b4', top: '18.2%', dxOffset: -58, scale: 0.72, delay: 1.1 },
] as const;

// Twinkling stars in the night sky (rendered behind clouds & city skyline)
const NIGHT_STARS = [
  { id: 'ns1', left: '8.2%', top: '4.0%', size: 3.5, dur: 2.8, delay: 0 },
  { id: 'ns2', left: '17.4%', top: '2.5%', size: 3.0, dur: 3.6, delay: 0.7 },
  { id: 'ns3', left: '29.1%', top: '3.0%', size: 3.5, dur: 3.1, delay: 1.4 },
  { id: 'ns4', left: '45.9%', top: '4.8%', size: 3.0, dur: 2.6, delay: 0.4 },
  { id: 'ns5', left: '51.9%', top: '2.8%', size: 3.5, dur: 3.9, delay: 1.8 },
  { id: 'ns6', left: '71.5%', top: '3.4%', size: 4.0, dur: 3.2, delay: 0.9 },
  { id: 'ns7', left: '78.8%', top: '2.6%', size: 3.0, dur: 2.9, delay: 2.1 },
  { id: 'ns8', left: '92.1%', top: '3.0%', size: 3.5, dur: 3.4, delay: 0.3 },
  { id: 'ns9', left: '96.6%', top: '9.9%', size: 3.0, dur: 3.7, delay: 1.5 },
  { id: 'ns10', left: '55.5%', top: '11.8%', size: 3.0, dur: 2.7, delay: 1.1 },
  { id: 'ns11', left: '67.1%', top: '13.4%', size: 3.5, dur: 3.5, delay: 2.3 },
  { id: 'ns12', left: '89.2%', top: '13.7%', size: 3.0, dur: 3.0, delay: 0.6 },
  { id: 'ns13', left: '12.5%', top: '7.5%', size: 2.5, dur: 3.3, delay: 1.2 },
  { id: 'ns14', left: '63.0%', top: '6.8%', size: 2.5, dur: 2.8, delay: 0.5 },
  { id: 'ns15', left: '84.5%', top: '8.5%', size: 2.5, dur: 3.8, delay: 1.9 },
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

      {/* Layer 1B: Twinkling Night Stars (behind clouds & towers) */}
      {isNight && !prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {NIGHT_STARS.map((star) => (
            <motion.span
              key={star.id}
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                backgroundColor: '#F6ECC6',
                boxShadow: '0 0 6px 1px rgba(246,236,198,0.75)',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                opacity: [0.2, 1, 0.25, 0.9, 0.2],
                scale: [0.85, 1.3, 0.9, 1.15, 0.85],
              }}
              transition={{
                duration: star.dur,
                delay: star.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full transform-gpu will-change-transform"
            />
          ))}
        </div>
      )}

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

      {/* Layer 2B: Migrating Swallows (behind city towers) */}
      {!prefersReducedMotion && !isNight && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {BIRDS.map((bird) => (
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

      {/* Layer 4: Falling Petals */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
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
