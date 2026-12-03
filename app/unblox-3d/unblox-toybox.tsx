'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  FastForward,
  Heart,
  Play,
  RefreshCw,
  Rotate3d,
  Trophy,
  Zap,
} from 'lucide-react';

type EscapeDir = 'up' | 'down' | 'left' | 'right' | 'front' | 'back';
type FaceName = 'front' | 'back' | 'right' | 'left' | 'top' | 'bottom';
type FaceGlyph = 'up' | 'down' | 'left' | 'right' | 'square';

interface CubeBlock {
  id: string;
  x: number; // -0.5, 0.5
  y: number; // -0.5, 0.5
  z: number; // -0.5, 0.5
  dir: EscapeDir;
  variant: 'regular' | 'tied';
  tiedTo?: string;
}

const INITIAL_CUBES: CubeBlock[] = [
  // Top layer (y = -0.5)
  { id: 'r1', x: -0.5, y: -0.5, z: 0.5, dir: 'front', variant: 'regular' },
  { id: 't1', x: 0.5, y: -0.5, z: 0.5, dir: 'up', variant: 'tied', tiedTo: 't2' },
  { id: 'r2', x: -0.5, y: -0.5, z: -0.5, dir: 'front', variant: 'regular' },
  { id: 'r3', x: 0.5, y: -0.5, z: -0.5, dir: 'right', variant: 'regular' },

  // Bottom layer (y = 0.5)
  { id: 'r4', x: -0.5, y: 0.5, z: 0.5, dir: 'up', variant: 'regular' },
  { id: 'r5', x: 0.5, y: 0.5, z: 0.5, dir: 'down', variant: 'regular' },
  { id: 'r6', x: -0.5, y: 0.5, z: -0.5, dir: 'left', variant: 'regular' },
  { id: 't2', x: 0.5, y: 0.5, z: -0.5, dir: 'up', variant: 'tied', tiedTo: 't1' },
];

const CUBE_SIZE = 60;
const GRID_STEP = 62;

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

// Mirrors GameColors.blockRegular (#8B5CF6) and GameColors.blockTied (#F8FAFC)
const FACE_SHADES: Record<CubeBlock['variant'], Record<FaceName, string>> = {
  regular: {
    top: '#A78BFA',
    front: '#8B5CF6',
    left: '#7C3AED',
    right: '#6D28D9',
    back: '#7C3AED',
    bottom: '#5B21B6',
  },
  tied: {
    top: '#FFFFFF',
    front: '#F8FAFC',
    left: '#F1F5F9',
    right: '#E2E8F0',
    back: '#E2E8F0',
    bottom: '#CBD5E1',
  },
};

const FACE_SHADES_HOVER: Record<CubeBlock['variant'], Record<FaceName, string>> = {
  regular: {
    top: '#C4B5FD',
    front: '#9D75FA',
    left: '#8B5CF6',
    right: '#7C3AED',
    back: '#8B5CF6',
    bottom: '#6D28D9',
  },
  tied: {
    top: '#FFFFFF',
    front: '#FFFFFF',
    left: '#F8FAFC',
    right: '#F1F5F9',
    back: '#F1F5F9',
    bottom: '#E2E8F0',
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
    return <span className="w-[14px] h-[14px] bg-[#18181B] pointer-events-none" />;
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
      className="w-[24px] h-[24px] text-[#18181B] pointer-events-none select-none"
      style={{ transform: `rotate(${rotation})` }}
      fill="currentColor"
      aria-hidden="true"
    >
      <polygon points="12,3.5 20.5,12 15.2,12 15.2,20.5 8.8,20.5 8.8,12 3.5,12" />
    </svg>
  );
}

export function UnbloxToybox() {
  const [flyingIds, setFlyingIds] = useState<string[]>([]);
  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [shakingIds, setShakingIds] = useState<string[]>([]);
  const [hoveredCubeId, setHoveredCubeId] = useState<string | null>(null);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [highCombo, setHighCombo] = useState(12);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  const [yaw, setYaw] = useState(-36);
  const [pitch, setPitch] = useState(-24);
  const [isHoveringStage, setIsHoveringStage] = useState(false);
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
      if (!dragRef.current.active && !isHoveringStage) {
        setYaw((prev) => prev + dt * 12);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isHoveringStage]);

  const activeCubes = INITIAL_CUBES.filter(
    (c) => !removedIds.includes(c.id) && !flyingIds.includes(c.id)
  );
  const remainingCount = activeCubes.length;
  const isCleared = remainingCount === 0;
  const isGameOver = lives === 0 && !isCleared;
  const isInProgress = removedIds.length > 0 || lives < 3;

  const hoveredCube = hoveredCubeId
    ? INITIAL_CUBES.find((c) => c.id === hoveredCubeId)
    : undefined;
  const highlightedIds = hoveredCube
    ? hoveredCube.tiedTo
      ? [hoveredCube.id, hoveredCube.tiedTo]
      : [hoveredCube.id]
    : [];

  const handleReset = () => {
    setFlyingIds([]);
    setRemovedIds([]);
    setShakingIds([]);
    setHoveredCubeId(null);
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
        nextRemaining === 0
          ? 'Puzzle cleared!'
          : group.length > 1
            ? 'Tied white pair launched together!'
            : null
      );

      setTimeout(() => {
        setRemovedIds((prev) => [...prev, ...ids]);
        setFlyingIds((prev) => prev.filter((id) => !ids.includes(id)));
      }, 340);
      return;
    }

    const ids = group.map((g) => g.id);
    setShakingIds(ids);
    setCombo(0);
    setLives((prev) => Math.max(0, prev - 1));
    setHintMessage(
      group.length > 1
        ? 'Both tied cubes need an open path!'
        : 'Blocked! Drag 360° to find clear cubes.'
    );
    setTimeout(() => {
      setShakingIds((curr) => curr.filter((id) => !ids.includes(id)));
    }, 320);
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
    <div className="w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0 font-[family-name:var(--font-unblox-display)]">
      {/* In-Game Toybox Preview Viewport (mirrors HomeScreenOverlay + GameColors) */}
      <div
        className="relative rounded-[28px] border-[2.5px] border-[#18181B] shadow-[6px_6px_0px_#18181B] overflow-hidden flex flex-col justify-between p-4 sm:p-5 select-none"
        style={{
          background:
            'linear-gradient(180deg, #BAE6FD 0%, #CCFBF1 52%, #A7F3D0 100%)',
        }}
      >
        {/* Top Game HUD Strip: High Combo + Active Combo Streak */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[11px] bg-[#FEF9C3] border-[1.8px] border-[#18181B] shadow-[2px_2px_0px_#18181B] text-xs font-black text-[#18181B]">
              <Trophy size={14} className="text-[#FF7A00]" strokeWidth={2.5} />
              <span className="tabular-nums">{highCombo}</span>
            </div>

            {combo >= 2 && (
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[11px] bg-gradient-to-r from-[#F97316] to-[#EF4444] border-[1.8px] border-[#18181B] shadow-[2px_2px_0px_#18181B] text-xs font-black text-white">
                <Zap size={13} className="text-[#FDE047] fill-[#FDE047]" />
                <span className="tabular-nums">x{combo}</span>
              </div>
            )}
          </div>

          <span className="px-2.5 py-1 rounded-full bg-white/80 border-[1.5px] border-[#18181B]/20 text-[11px] font-bold text-[#18181B]/75 font-[family-name:var(--font-unblox-body)]">
            {hintMessage ?? 'Interactive preview'}
          </span>
        </div>

        {/* True 3D Interactive Stage */}
        <div
          className="relative w-full h-[240px] sm:h-[260px] flex items-center justify-center touch-none cursor-grab active:cursor-grabbing my-1"
          style={{ perspective: '950px' }}
          onPointerEnter={() => setIsHoveringStage(true)}
          onPointerLeave={() => {
            setIsHoveringStage(false);
            setHoveredCubeId(null);
            onStagePointerUp();
          }}
          onPointerDown={onStagePointerDown}
          onPointerMove={onStagePointerMove}
          onPointerUp={onStagePointerUp}
        >
          <div
            aria-hidden="true"
            className="absolute bottom-4 w-36 h-7 rounded-full bg-[#0F172A]/18 blur-md pointer-events-none transition-opacity duration-300"
            style={{ opacity: isCleared ? 0 : 1 }}
          />

          <div
            className="relative"
            style={{
              width: 0,
              height: 0,
              transformStyle: 'preserve-3d',
              transform: `rotateX(${pitch}deg) rotateY(${yaw}deg)`,
              transition: isStepSpinning
                ? 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
            }}
          >
            {INITIAL_CUBES.filter((c) => !removedIds.includes(c.id)).map((cube) => {
              const isFlying = flyingIds.includes(cube.id);
              const isShaking = shakingIds.includes(cube.id);
              const isHighlighted = highlightedIds.includes(cube.id);
              const [vx, vy, vz] = DIR_VECTORS[cube.dir];

              const tx =
                cube.x * GRID_STEP + (isFlying ? vx * 240 : isShaking ? vx * 8 : 0);
              const ty =
                cube.y * GRID_STEP + (isFlying ? vy * 240 : isShaking ? vy * 8 : 0);
              const tz =
                cube.z * GRID_STEP + (isFlying ? vz * 240 : isShaking ? vz * 8 : 0);
              const scale = isFlying ? 0.25 : 1;

              return (
                <div
                  key={cube.id}
                  onClick={() => handleCubeTap(cube)}
                  onPointerEnter={() => setHoveredCubeId(cube.id)}
                  onPointerLeave={() =>
                    setHoveredCubeId((prev) => (prev === cube.id ? null : prev))
                  }
                  role="button"
                  tabIndex={0}
                  aria-label={`3D ${cube.variant === 'tied' ? 'tied pearl-white' : 'purple'} cube pointing ${cube.dir}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCubeTap(cube);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                  style={{
                    position: 'absolute',
                    left: -half,
                    top: -half,
                    width: CUBE_SIZE,
                    height: CUBE_SIZE,
                    transformStyle: 'preserve-3d',
                    transform: `translate3d(${tx}px, ${ty}px, ${tz}px) scale3d(${scale}, ${scale}, ${scale})`,
                    transition: isFlying
                      ? 'transform 340ms cubic-bezier(0.2, 0.9, 0.3, 1)'
                      : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {faces.map((face) => {
                    const glyph = getFaceGlyph(cube.dir, face);
                    const palette = isHighlighted ? FACE_SHADES_HOVER : FACE_SHADES;
                    const bg = isShaking ? '#FCA5A5' : palette[cube.variant][face];
                    const bandColor = isHighlighted ? '#FBBF24' : '#F59E0B';

                    return (
                      <div
                        key={face}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundColor: bg,
                          border: '2px solid #18181B',
                          boxSizing: 'border-box',
                          boxShadow:
                            cube.variant === 'tied' && !isShaking
                              ? `inset 0 0 0 4.5px ${bandColor}`
                              : undefined,
                          backfaceVisibility: 'hidden',
                          transform: getFaceTransform(face, half),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'background-color 140ms ease',
                        }}
                      >
                        <SharpFaceGlyph glyph={glyph} />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* 360° Rotate Pill (mirrors home_screen_overlay.dart lines 384-423) */}
        <div className="relative z-10 flex justify-center mb-3">
          <button
            type="button"
            onClick={handleSpinStep}
            title="Rotate puzzle 90°"
            aria-label="Rotate puzzle 90 degrees"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border-[1.8px] border-[#18181B] shadow-[2px_2px_0px_#18181B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all text-xs font-black text-[#18181B] cursor-pointer"
          >
            <Rotate3d size={15} className="text-[#8B5CF6]" strokeWidth={2.5} />
            <span>360°</span>
          </button>
        </div>

        {/* Bottom Level & Action Card (mirrors home_screen_overlay.dart lines 430-674) */}
        <div className="relative z-10 w-full bg-white rounded-[20px] border-[2.5px] border-[#18181B] shadow-[4px_4px_0px_#18181B] p-3.5 sm:p-4">
          {/* Level Info Header Row */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="inline-flex items-center px-2.5 py-1 rounded-[10px] bg-[#FF7A00] border-[1.6px] border-[#18181B] text-white text-xs font-black tracking-wide">
              LV. 1
            </div>

            <div className="flex items-center gap-1" aria-label={`${lives} lives remaining`}>
              {[0, 1, 2].map((idx) => {
                const active = idx < lives;
                return (
                  <Heart
                    key={idx}
                    size={18}
                    className={
                      active ? 'text-[#FF5252] fill-[#FF5252]' : 'text-[#18181B]/25'
                    }
                    strokeWidth={2.4}
                  />
                );
              })}
            </div>

            <div
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-[8px] border-[1.2px] border-[#18181B]/50 text-xs font-black tabular-nums ${
                isInProgress
                  ? 'bg-[#FEF3C7] text-[#8B5CF6]'
                  : 'bg-[#F1F5F9] text-[#18181B]'
              }`}
            >
              <Box
                size={13}
                className={isInProgress ? 'text-[#8B5CF6]' : 'text-[#18181B]'}
                strokeWidth={2.5}
              />
              <span>{remainingCount}</span>
            </div>
          </div>

          {/* Tactile Play / Continue / Reset Row */}
          <div className="flex items-center gap-2">
            {isInProgress && (
              <button
                type="button"
                onClick={handleReset}
                title="Restart level"
                aria-label="Restart level"
                className="w-[46px] h-[46px] rounded-[14px] bg-white border-[2.2px] border-[#18181B] shadow-[0_3.5px_0_#18181B] hover:translate-y-[1.5px] hover:shadow-[0_2px_0_#18181B] active:translate-y-[3.5px] active:shadow-none transition-all flex items-center justify-center text-[#18181B] cursor-pointer shrink-0"
              >
                <RefreshCw size={19} strokeWidth={2.6} />
              </button>
            )}

            <button
              type="button"
              onClick={isCleared || isGameOver ? handleReset : handleSpinStep}
              className={`flex-1 h-[46px] rounded-[14px] border-[2.2px] border-[#18181B] shadow-[0_3.5px_0_#18181B] hover:translate-y-[1.5px] hover:shadow-[0_2px_0_#18181B] active:translate-y-[3.5px] active:shadow-none transition-all flex items-center justify-center gap-2 text-sm font-black tracking-wider text-[#18181B] cursor-pointer ${
                isCleared
                  ? 'bg-[#FFC72C]'
                  : isInProgress
                    ? 'bg-[#4ADE80]'
                    : 'bg-[#FFC72C]'
              }`}
            >
              {isCleared ? (
                <>
                  <RefreshCw size={17} strokeWidth={2.8} />
                  <span>PLAY AGAIN</span>
                </>
              ) : isGameOver ? (
                <>
                  <RefreshCw size={17} strokeWidth={2.8} />
                  <span>RETRY LV. 1</span>
                </>
              ) : isInProgress ? (
                <>
                  <FastForward size={18} strokeWidth={2.7} />
                  <span>ROTATE 90°</span>
                </>
              ) : (
                <>
                  <Play size={18} className="fill-[#18181B]" />
                  <span>TAP CUBES TO PLAY</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
