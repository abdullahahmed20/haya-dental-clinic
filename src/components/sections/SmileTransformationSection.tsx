'use client';

import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { MoveHorizontal, Rotate3d, Sparkles, Info } from 'lucide-react';
import { useMotionPreferences } from '@/hooks/useReducedMotion';
import type { SimulationMode } from '@/components/3d/SmileArchInspectorScene';

const SmileArchInspectorScene = dynamic(
  () =>
    import('@/components/3d/SmileArchInspectorScene').then(
      (m) => m.SmileArchInspectorScene
    ),
  { ssr: false }
);

const MODES: {
  id: SimulationMode;
  label: string;
  beforeTitle: string;
  afterTitle: string;
  beforeShade: string;
  afterShade: string;
  description: string;
}[] = [
  {
    id: 'veneers',
    label: 'Porcelain Veneers',
    beforeTitle: 'Uneven Incisal Wear & Spacing',
    afterTitle: 'Hand-Layered Ceramic Symmetry',
    beforeShade: 'Shade A3 · Micro-chips',
    afterShade: 'Shade BL3 · Golden Ratio',
    description:
      'Illustrates how ultra-thin ceramic veneers harmonize edge contours, proportions, and light reflection.',
  },
  {
    id: 'aligners',
    label: 'Clear Aligners',
    beforeTitle: 'Mild Anterior Crowding',
    afterTitle: 'Balanced Arch Alignment',
    beforeShade: 'Pre-Aligner Arch',
    afterShade: '3D Staged Symmetry',
    description:
      'Visualizes gradual rotational alignment and arch expansion using clear removable aligner trays.',
  },
  {
    id: 'whitening',
    label: 'Enamel Brightening',
    beforeTitle: 'Deep Surface Discoloration',
    afterTitle: 'Luminous Mineral Clarity',
    beforeShade: 'Warm Stained Enamel',
    afterShade: 'Clinical Brightened Tone',
    description:
      'Demonstrates controlled clinical shade elevation while preserving natural enamel translucency.',
  },
];

export function SmileTransformationSection() {
  const [sliderPercent, setSliderPercent] = useState(58);
  const [mode, setMode] = useState<SimulationMode>('veneers');
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const { prefersReducedMotion, isMobile } = useMotionPreferences();

  const currentMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section
      id="transformation"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F6F1] to-[#E9E1D5]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
            3D Digital Smile Design Studio
          </p>
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="mt-3 font-serif text-3xl leading-tight font-normal text-[#202020] sm:text-5xl"
          >
            One Smile Can Change{' '}
            <span className="italic text-[#9E7E43]">Everything.</span>
          </motion.h2>
          <p className="mt-4 text-sm leading-relaxed text-[#202020]/75 sm:text-base">
            Drag the comparison handle to explore how Digital Smile Design models shade,
            alignment, and ceramic harmony—alongside a live interactive 3D dental arch.
          </p>
        </div>

        {/* Simulation Mode Tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {MODES.map((m) => {
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.15em] uppercase transition-all cursor-pointer ${
                  active
                    ? 'bg-[#202020] text-[#FFFFFF] shadow-md'
                    : 'border border-[#202020]/15 bg-[#FFFFFF]/80 text-[#202020]/75 hover:border-[#C6A66B]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Split Layout: Interactive Before/After Comparison Slider + Live 3D Arch Inspector */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Before / After Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="slider"
              tabIndex={0}
              aria-label="Before and after digital smile design comparison slider"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={sliderPercent}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setSliderPercent((v) => Math.max(4, v - 4));
                if (e.key === 'ArrowRight') setSliderPercent((v) => Math.min(96, v + 4));
              }}
              className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-[#202020]/12 bg-[#202020] select-none touch-none shadow-[0_28px_70px_-24px_rgba(32,32,32,0.32)] cursor-ew-resize sm:h-[440px]"
            >
              {/* AFTER Layer (Full Background) */}
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#F8F6F1] via-[#FFFFFF] to-[#E9E1D5] p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="rounded-full border border-[#C6A66B]/50 bg-[#FFFFFF]/90 px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#9E7E43] uppercase">
                    After · {currentMode.afterShade}
                  </span>
                </div>

                {/* Sculpted Luminous Ceramic Smile Illustration */}
                <SmileGraphic
                  variant="after"
                  mode={mode}
                />

                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-serif text-xl text-[#202020] sm:text-2xl">
                      {currentMode.afterTitle}
                    </p>
                    <p className="text-xs text-[#202020]/65">
                      Illustrative Digital Smile Design Simulation
                    </p>
                  </div>
                </div>
              </div>

              {/* BEFORE Layer (Clipped by Slider %) */}
              <div
                className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#2B2926] via-[#202020] to-[#171615] p-6 text-[#F8F6F1] sm:p-8"
                style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-full border border-[#F8F6F1]/25 bg-[#202020]/80 px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#DFC79A] uppercase">
                    Before · {currentMode.beforeShade}
                  </span>
                </div>

                <SmileGraphic
                  variant="before"
                  mode={mode}
                />

                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-serif text-xl text-[#F8F6F1] sm:text-2xl">
                      {currentMode.beforeTitle}
                    </p>
                    <p className="text-xs text-[#F8F6F1]/60">
                      Baseline Diagnostic Simulation
                    </p>
                  </div>
                </div>
              </div>

              {/* Gold Divider Line & Draggable Handle */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#C6A66B] shadow-[0_0_16px_rgba(198,166,107,0.8)]"
                style={{ left: `${sliderPercent}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C6A66B] bg-[#202020] text-[#FFFFFF] shadow-xl">
                  <MoveHorizontal className="h-5 w-5 text-[#DFC79A]" />
                </div>
              </div>
            </div>
          </div>

          {/* Real-Time 3D Interactive Dental Arch Inspector */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#202020]/10 bg-[#FFFFFF]/80 p-6 backdrop-blur-xl shadow-[0_24px_60px_-28px_rgba(32,32,32,0.2)] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#9E7E43] uppercase">
                  <Rotate3d className="h-3.5 w-3.5" />
                  Live 3D Arch Inspector
                </span>
                <span className="font-mono text-[11px] text-[#202020]/60">
                  {sliderPercent}% DESIGN
                </span>
              </div>
              <p className="mt-2 text-xs text-[#202020]/70">
                Drag inside the 3D viewport to orbit the sculpted upper arch. Moving the
                comparison slider dynamically updates enamel shade &amp; alignment in real time.
              </p>
            </div>

            <div className="my-4 h-[230px] w-full overflow-hidden rounded-2xl border border-[#202020]/8 bg-gradient-to-b from-[#F8F6F1] to-[#E9E1D5]/55">
              <SmileArchInspectorScene
                mode={mode}
                splitPercent={sliderPercent}
                reducedMotion={prefersReducedMotion}
                isMobile={isMobile}
              />
            </div>

            <div className="space-y-3 border-t border-[#202020]/10 pt-4">
              <p className="text-sm leading-relaxed text-[#202020]/80">
                {currentMode.description}
              </p>
              <div className="flex items-start gap-2 rounded-xl bg-[#F8F6F1] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#202020]/70">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E7E43]" />
                <span>
                  <strong>Illustrative Simulation Notice:</strong> Visuals represent digital smile
                  modeling concepts rather than actual patient clinical photographs. Individual
                  clinical outcomes vary.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SmileGraphic({
  variant,
  mode,
}: {
  variant: 'before' | 'after';
  mode: SimulationMode;
}) {
  const isAfter = variant === 'after';
  const toothFill = isAfter
    ? '#FFFDF9'
    : mode === 'whitening'
      ? '#D7C49E'
      : '#E4D8BE';
  const toothStroke = isAfter ? '#C6A66B' : '#9C8D73';

  // Subtle geometric tooth crown silhouettes illustrating alignment & contour changes
  const teeth = [
    { x: 56, w: 34, h: 48, dy: isAfter ? -4 : mode === 'aligners' ? 3 : -2, r: isAfter ? 0 : mode === 'aligners' ? -7 : 0 },
    { x: 94, w: 36, h: 56, dy: isAfter ? -2 : mode === 'aligners' ? -5 : 1, r: isAfter ? 0 : mode === 'aligners' ? 6 : 0 },
    { x: 134, w: 32, h: 50, dy: isAfter ? 0 : mode === 'aligners' ? 5 : 2, r: isAfter ? 0 : mode === 'aligners' ? -9 : -2 },
    { x: 170, w: 42, h: 62, dy: isAfter ? 2 : mode === 'veneers' ? -3 : 3, r: isAfter ? 0 : mode === 'aligners' ? 4 : 0 },
    { x: 216, w: 42, h: 62, dy: isAfter ? 2 : mode === 'veneers' ? -4 : 0, r: isAfter ? 0 : mode === 'aligners' ? -5 : 0 },
    { x: 262, w: 32, h: 50, dy: isAfter ? 0 : mode === 'aligners' ? 4 : -1, r: isAfter ? 0 : mode === 'aligners' ? 8 : 2 },
    { x: 298, w: 36, h: 56, dy: isAfter ? -2 : mode === 'aligners' ? -4 : 2, r: isAfter ? 0 : mode === 'aligners' ? -5 : 0 },
    { x: 338, w: 34, h: 48, dy: isAfter ? -4 : mode === 'aligners' ? 3 : -2, r: isAfter ? 0 : mode === 'aligners' ? 6 : 0 },
  ];

  return (
    <div className="relative flex items-center justify-center py-4">
      <svg viewBox="0 0 428 150" className="w-full max-w-md drop-shadow-sm" fill="none">
        {/* Soft gingival arch curve */}
        <path
          d="M28 48C120 20 308 20 400 48"
          stroke={isAfter ? '#D9B6A8' : '#736258'}
          strokeWidth="10"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />

        {teeth.map((t, i) => (
          <g
            key={i}
            transform={`translate(${t.x}, ${44 + t.dy}) rotate(${t.r}, ${t.w / 2}, ${t.h / 2})`}
          >
            <rect
              x="0"
              y="0"
              width={t.w}
              height={t.h}
              rx={isAfter ? 11 : 7}
              fill={toothFill}
              stroke={toothStroke}
              strokeWidth="1.5"
            />
            {/* Enamel specular highlight */}
            <path
              d={`M${t.w * 0.25} 10V${t.h * 0.65}`}
              stroke="#FFFFFF"
              strokeOpacity={isAfter ? 0.85 : 0.3}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {!isAfter && mode === 'veneers' && (i === 3 || i === 4) && (
              <path
                d={`M4 ${t.h - 4}L${t.w * 0.4} ${t.h - 1}L${t.w - 4} ${t.h - 5}`}
                stroke="#8F7E64"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}

        {/* Golden Smile Curve Overlay */}
        <path
          d="M46 108C140 138 288 138 382 108"
          stroke="#C6A66B"
          strokeOpacity={isAfter ? 0.95 : 0.35}
          strokeWidth={isAfter ? '2.2' : '1.2'}
          strokeDasharray={isAfter ? undefined : '5 5'}
          strokeLinecap="round"
        />
      </svg>

      {isAfter && (
        <Sparkles className="pointer-events-none absolute top-4 right-10 h-5 w-5 text-[#C6A66B] opacity-80" />
      )}
    </div>
  );
}
