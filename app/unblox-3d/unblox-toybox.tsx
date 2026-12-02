'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Heart,
  Link2,
  RefreshCw,
  Rotate3d,
  Trophy,
  Zap,
} from 'lucide-react';
import { FaApple, FaGooglePlay } from 'react-icons/fa';

type EscapeDir = 'up' | 'down' | 'left' | 'right' | 'front' | 'back';
type FaceName = 'front' | 'back' | 'right' | 'left' | 'top' | 'bottom';
type FaceGlyph = 'up' | 'down' | 'left' | 'right' | 'square';

interface CubeBlock {
  id: string;
  x: number; // -0.5, 0.5
  y: number; // -0.5, 0.5
  z: number; // -0.5, 0.5
  dir: EscapeDir;
  variant: 'white' | 'purple' | 'tied';
  tiedTo?: string;
}

const INITIAL_CUBES: CubeBlock[] = [
  // Top layer (y = -0.5)
  { id: 'p1', x: -0.5, y: -0.5, z: 0.5, dir: 'front', variant: 'purple' },
  { id: 't1', x: 0.5, y: -0.5, z: 0.5, dir: 'up', variant: 'tied', tiedTo: 't2' },
  { id: 'w1', x: -0.5, y: -0.5, z: -0.5, dir: 'front', variant: 'white' },
  { id: 'w2', x: 0.5, y: -0.5, z: -0.5, dir: 'right', variant: 'white' },

  // Bottom layer (y = 0.5)
  { id: 'w3', x: -0.5, y: 0.5, z: 0.5, dir: 'up', variant: 'white' },
  { id: 'p2', x: 0.5, y: 0.5, z: 0.5, dir: 'down', variant: 'purple' },
  { id: 'w4', x: -0.5, y: 0.5, z: -0.5, dir: 'left', variant: 'white' },
  { id: 't2', x: 0.5, y: 0.5, z: -0.5, dir: 'up', variant: 'tied', tiedTo: 't1' },
];

const CUBE_SIZE = 60;
const GRID_STEP = 61;

const APP_STORE_URL = 'https://apps.apple.com/app/tap-block-away-3d-unblox/id6827626889';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.unblox3d.game';

const DIR_VECTORS: Record<EscapeDir, [number, number, number]> = {
  up: [0, -1, 0],
  down: [0, 1, 0],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
};

function getFaceGlyph(dir: EscapeDir, face: FaceName): FaceGlyph {
  switch (dir) {
    case 'up':
      return face === 'top' || face === 'bottom' ? 'square' : 'up';
    case 'down':
      return face === 'top' || face === 'bottom' ? 'square' : 'down';
    case 'right':
      if (face === 'right' || face === 'left') return 'square';
      return face === 'back' ? 'left' : 'right';
    case 'left':
      if (face === 'right' || face === 'left') return 'square';
      return face === 'back' ? 'right' : 'left';
    case 'front':
      if (face === 'front' || face === 'back') return 'square';
      if (face === 'right') return 'left';
      if (face === 'left') return 'right';
      if (face === 'top') return 'down';
      return 'up';
    case 'back':
      if (face === 'front' || face === 'back') return 'square';
      if (face === 'right') return 'right';
      if (face === 'left') return 'left';
      if (face === 'top') return 'up';
      return 'down';
  }
}

const FACE_SHADES: Record<CubeBlock['variant'], Record<FaceName, string>> = {
  white: {
    top: '#FFFFFF',
    front: '#F8FAFC',
    left: '#F1F5F9',
    right: '#E2E8F0',
    back: '#E2E8F0',
    bottom: '#CBD5E1',
  },
  purple: {
    top: '#A78BFA',
    front: '#8B5CF6',
    left: '#7C3AED',
    right: '#6D28D9',
    back: '#7C3AED',
    bottom: '#5B21B6',
  },
  tied: {
    top: '#FCD34D',
    front: '#FBBF24',
    left: '#F59E0B',
    right: '#F59E0B',
    back: '#D97706',
    bottom: '#D97706',
  },
};

function getFaceTransform(face: FaceName, half: number): string {
  switch (face) {
    case 'front':
      return `rotateY(0deg) translateZ(${half}px)`;
    case 'back':
      return `rotateY(180deg) translateZ(${half}px)`;
    case 'right':
      return `rotateY(90deg) translateZ(${half}px)`;
    case 'left':
      return `rotateY(-90deg) translateZ(${half}px)`;
    case 'top':
      return `rotateX(90deg) translateZ(${half}px)`;
    case 'bottom':
      return `rotateX(-90deg) translateZ(${half}px)`;
  }
}

function hasClearRay(cube: CubeBlock, blockers: CubeBlock[]): boolean {
  const [vx, vy, vz] = DIR_VECTORS[cube.dir];
  return !blockers.some((other) => {
    if (other.id === cube.id) return false;
    if (vx !== 0) return other.y === cube.y && other.z === cube.z && (other.x - cube.x) * vx > 0;
    if (vy !== 0) return other.x === cube.x && other.z === cube.z && (other.y - cube.y) * vy > 0;
    return other.x === cube.x && other.y === cube.y && (other.z - cube.z) * vz > 0;
  });
}

function SharpFaceGlyph({ glyph }: { glyph: FaceGlyph }) {
  if (glyph === 'square') {
    return <span className="w-4 h-4 bg-[#18181B] pointer-events-none" />;
  }

  const rotation =
    glyph === 'up'
      ? '0deg'
      : glyph === 'right'
        ? '90deg'
        : glyph === 'down'
          ? '180deg'
          : '270deg';

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-7 h-7 text-[#18181B] pointer-events-none select-none"
      style={{ transform: `rotate(${rotation})` }}
      fill="currentColor"
      aria-hidden="true"
    >
      <polygon points="12,3 21,12 15.5,12 15.5,21 8.5,21 8.5,12 3,12" />
    </svg>
  );
}

export function UnbloxToybox() {
  const [flyingIds, setFlyingIds] = useState<string[]>([]);
  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [shakingIds, setShakingIds] = useState<string[]>([]);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [highCombo, setHighCombo] = useState(12);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  const [yaw, setYaw] = useState(-36);
  const [pitch, setPitch] = useState(-24);
  const [isHovering, setIsHovering] = useState(false);
  const [isStepSpinning, setIsStepSpinning] = useState(false);

  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    startYaw: number;
    startPitch: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    startYaw: -36,
    startPitch: -24,
  });

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!dragRef.current.active && !isHovering) {
        setYaw((prev) => prev + dt * 14);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isHovering]);

  const activeCubes = INITIAL_CUBES.filter(
    (c) => !removedIds.includes(c.id) && !flyingIds.includes(c.id)
  );
  const remainingCount = activeCubes.length;
  const isCleared = remainingCount === 0;
  const isGameOver = lives === 0 && !isCleared;

  const handleReset = () => {
    setFlyingIds([]);
    setRemovedIds([]);
    setShakingIds([]);
    setLives(3);
    setCombo(0);
    setHintMessage(null);
  };

  const handleSpinStep = () => {
    setIsStepSpinning(true);
    setYaw((prev) => prev + 90);
    setTimeout(() => setIsStepSpinning(false), 380);
  };

  const handleCubeTap = (cube: CubeBlock) => {
    if (dragRef.current.moved) return;
    if (isCleared || isGameOver) return;
    if (flyingIds.includes(cube.id) || removedIds.includes(cube.id)) return;

    const group = cube.tiedTo
      ? activeCubes.filter((c) => c.id === cube.id || c.id === cube.tiedTo)
      : [cube];

    const blockers = activeCubes.filter((c) => !group.some((g) => g.id === c.id));
    const canEscape = group.every((member) => hasClearRay(member, blockers));

    if (canEscape) {
      const ids = group.map((g) => g.id);
      const nextCombo = combo + group.length;
      setFlyingIds((prev) => [...prev, ...ids]);
      setCombo(nextCombo);
      if (nextCombo > highCombo) setHighCombo(nextCombo);

      const nextRemaining = remainingCount - group.length;
      setHintMessage(
        group.length > 1
          ? 'Tied amber pair launched together!'
          : nextRemaining === 0
            ? '3D Puzzle Cleared!'
            : null
      );

      setTimeout(() => {
        setRemovedIds((prev) => [...prev, ...ids]);
        setFlyingIds((prev) => prev.filter((id) => !ids.includes(id)));
      }, 360);
      return;
    }

    const ids = group.map((g) => g.id);
    setShakingIds(ids);
    setCombo(0);
    setLives((prev) => Math.max(0, prev - 1));
    setHintMessage(
      group.length > 1
        ? 'Both tied amber cubes must have a clear sky path!'
        : 'Blocked! Drag to rotate 360° and find clear cubes.'
    );
    setTimeout(() => {
      setShakingIds((curr) => curr.filter((id) => !ids.includes(id)));
    }, 340);
  };

  const onStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startYaw: yaw,
      startPitch: pitch,
    };
  };

  const onStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }
    setYaw(dragRef.current.startYaw + dx * 0.55);
    setPitch(Math.max(-65, Math.min(45, dragRef.current.startPitch - dy * 0.45)));
  };

  const onStagePointerUp = () => {
    dragRef.current.active = false;
    setTimeout(() => {
      dragRef.current.moved = false;
    }, 40);
  };

  const half = CUBE_SIZE / 2;
  const faces: FaceName[] = ['front', 'back', 'right', 'left', 'top', 'bottom'];

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center">
      {/* Combo Streak & Trophy Badges (mirrors home_screen_overlay.dart) */}
      <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[12px] bg-[#FEF9C3] border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] text-xs font-black text-[#18181B]">
          <Trophy size={15} className="text-[#FF7A00]" strokeWidth={2.5} />
          <span>{highCombo}</span>
        </div>

        {combo >= 2 ? (
          <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[12px] bg-gradient-to-r from-[#F97316] to-[#EF4444] border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] text-xs font-black text-white">
            <Zap size={14} className="text-[#FDE047] fill-[#FDE047]" />
            <span>x{combo}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[12px] bg-white border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] text-xs font-extrabold text-[#18181B]">
            <Link2 size={14} className="text-[#F59E0B]" strokeWidth={2.5} />
            <span>TIED BLOCKS</span>
          </div>
        )}
      </div>

      {/* True 3D Interactive Stage */}
      <div
        className="relative w-full h-[250px] sm:h-[265px] flex items-center justify-center touch-none select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: '950px' }}
        onPointerEnter={() => setIsHovering(true)}
        onPointerLeave={() => {
          setIsHovering(false);
          onStagePointerUp();
        }}
        onPointerDown={onStagePointerDown}
        onPointerMove={onStagePointerMove}
        onPointerUp={onStagePointerUp}
      >
        <div className="absolute bottom-5 w-44 h-9 rounded-full bg-[#0F172A]/18 blur-md pointer-events-none" />

        <div
          className="relative"
          style={{
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
            transform: `rotateX(${pitch}deg) rotateY(${yaw}deg)`,
            transition: isStepSpinning ? 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
          }}
        >
          {INITIAL_CUBES.filter((c) => !removedIds.includes(c.id)).map((cube) => {
            const isFlying = flyingIds.includes(cube.id);
            const isShaking = shakingIds.includes(cube.id);
            const [vx, vy, vz] = DIR_VECTORS[cube.dir];

            const tx = cube.x * GRID_STEP + (isFlying ? vx * 240 : isShaking ? vx * 7 : 0);
            const ty = cube.y * GRID_STEP + (isFlying ? vy * 240 : isShaking ? vy * 7 : 0);
            const tz = cube.z * GRID_STEP + (isFlying ? vz * 240 : isShaking ? vz * 7 : 0);
            const scale = isFlying ? 0.25 : 1;

            return (
              <div
                key={cube.id}
                onClick={() => handleCubeTap(cube)}
                role="button"
                tabIndex={0}
                aria-label={`3D ${cube.variant} cube pointing ${cube.dir}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCubeTap(cube);
                  }
                }}
                className="cursor-pointer"
                style={{
                  position: 'absolute',
                  left: -half,
                  top: -half,
                  width: CUBE_SIZE,
                  height: CUBE_SIZE,
                  transformStyle: 'preserve-3d',
                  transform: `translate3d(${tx}px, ${ty}px, ${tz}px) scale3d(${scale}, ${scale}, ${scale})`,
                  transition: isFlying
                    ? 'transform 360ms cubic-bezier(0.2, 0.9, 0.3, 1)'
                    : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {faces.map((face) => {
                  const glyph = getFaceGlyph(cube.dir, face);
                  const bg = isShaking ? '#FCA5A5' : FACE_SHADES[cube.variant][face];

                  return (
                    <div
                      key={face}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: bg,
                        border: '2.5px solid #18181B',
                        borderRadius: '0px',
                        backfaceVisibility: 'hidden',
                        transform: getFaceTransform(face, half),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <SharpFaceGlyph glyph={glyph} />
                      {cube.variant === 'tied' && glyph !== 'square' && (
                        <span className="absolute inset-x-0 bottom-0 h-1.5 bg-[#18181B]/25 pointer-events-none" />
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Feedback Banner + 360° Rotate Pill */}
      <div className="flex flex-col items-center gap-2 mb-3">
        <div className="min-h-[26px] flex items-center justify-center">
          {isCleared ? (
            <span className="px-3 py-1 rounded-full bg-[#10B981] text-white text-xs font-black border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B]">
              CLEARED! READY FOR THE FULL GAME
            </span>
          ) : isGameOver ? (
            <span className="px-3 py-1 rounded-full bg-[#FF5252] text-white text-xs font-black border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B]">
              OUT OF HEARTS — TAP RESET
            </span>
          ) : hintMessage ? (
            <span className="px-3 py-1 rounded-full bg-white text-[#18181B] text-xs font-bold border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B]">
              {hintMessage}
            </span>
          ) : (
            <span className="text-xs font-bold text-[#18181B]/75">
              Drag to orbit 360° • Tap cubes to unblox
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleSpinStep}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border-[2px] border-[#18181B] shadow-[2px_2px_0px_#18181B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all text-xs font-black text-[#18181B] cursor-pointer"
        >
          <Rotate3d size={15} className="text-[#8B5CF6]" strokeWidth={2.6} />
          <span>360°</span>
        </button>
      </div>

      {/* Bottom Level & Download Card (mirrors home_screen_overlay.dart bottom card) */}
      <div className="w-full bg-white rounded-[22px] border-[2.5px] border-[#18181B] shadow-[4px_4px_0px_#18181B] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#FF7A00] border-[1.8px] border-[#18181B] text-white text-xs font-black tracking-wide">
            <span>LV. 1</span>
          </div>

          <div className="flex items-center gap-1" aria-label={`${lives} lives remaining`}>
            {[0, 1, 2].map((idx) => {
              const active = idx < lives;
              return (
                <Heart
                  key={idx}
                  size={19}
                  className={
                    active ? 'text-[#FF5252] fill-[#FF5252]' : 'text-[#18181B]/25'
                  }
                  strokeWidth={2.5}
                />
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[#F1F5F9] border-[1.4px] border-[#18181B]/60 text-xs font-black text-[#18181B]">
            <Box size={14} className="text-[#8B5CF6]" strokeWidth={2.5} />
            <span>{remainingCount}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
          {(removedIds.length > 0 || lives < 3) && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset mini puzzle"
              aria-label="Reset mini puzzle"
              className="sm:w-[52px] h-[52px] rounded-[16px] bg-white border-[2.2px] border-[#18181B] shadow-[0_3.5px_0_#18181B] hover:translate-y-[1.5px] hover:shadow-[0_2px_0_#18181B] active:translate-y-[3.5px] active:shadow-none transition-all flex items-center justify-center text-[#18181B] cursor-pointer shrink-0"
            >
              <RefreshCw size={20} strokeWidth={2.6} />
            </button>
          )}

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[52px] rounded-[16px] bg-[#FFC72C] text-[#18181B] border-[2.2px] border-[#18181B] shadow-[0_3.5px_0_#18181B] hover:translate-y-[1.5px] hover:shadow-[0_2px_0_#18181B] active:translate-y-[3.5px] active:shadow-none transition-all no-underline"
          >
            <FaApple className="text-2xl shrink-0" />
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                Download on
              </span>
              <span className="text-sm font-black tracking-tight">App Store</span>
            </div>
          </a>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[52px] rounded-[16px] bg-[#4ADE80] text-[#18181B] border-[2.2px] border-[#18181B] shadow-[0_3.5px_0_#18181B] hover:translate-y-[1.5px] hover:shadow-[0_2px_0_#18181B] active:translate-y-[3.5px] active:shadow-none transition-all no-underline"
          >
            <FaGooglePlay className="text-xl shrink-0" />
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                Get it on
              </span>
              <span className="text-sm font-black tracking-tight">Google Play</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
