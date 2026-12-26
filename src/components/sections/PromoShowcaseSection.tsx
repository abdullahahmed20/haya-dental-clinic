'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const PromoFilmScene = dynamic(
  () => import('@/components/3d/PromoFilmScene').then((m) => m.PromoFilmScene),
  { ssr: false }
);

const STAGES = [
  {
    id: 0,
    label: '01 · Form',
    title: 'Precision Sculpted Enamel',
    caption: 'A solitary ceramic tooth emerges inside a silent architectural studio.',
    targetProgress: 0.12,
  },
  {
    id: 1,
    label: '02 · Approach',
    title: 'Microscopic Optical Focus',
    caption: 'The lens glides inward, revealing translucent surface depth and natural contour.',
    targetProgress: 0.34,
  },
  {
    id: 2,
    label: '03 · Harmony',
    title: 'Evolution Into a Radiant Smile',
    caption: 'Form multiplies into a balanced, luminous arch crafted to fit facial proportions.',
    targetProgress: 0.58,
  },
  {
    id: 3,
    label: '04 · Radiance',
    title: 'Golden Light Dispersion',
    caption: 'Champagne luminescence radiates outward as confidence takes center stage.',
    targetProgress: 0.78,
  },
  {
    id: 4,
    label: '05 · Signature',
    title: 'HAYA DENTAL CLINIC',
    caption: 'Your Smile. Our Art.',
    targetProgress: 0.96,
  },
];

export function PromoShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.12);
  const [isPlaying, setIsPlaying] = useState(false);
  const { prefersReducedMotion, isMobile } = useMotionPreferences();

  // Bind scroll-triggered cinematic progression when not manually playing film loop
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 75%',
      end: 'bottom 25%',
      scrub: 0.6,
      onUpdate: (self) => {
        if (!isPlaying) {
          setProgress(self.progress);
        }
      },
    });

    return () => trigger.kill();
  }, [isPlaying, prefersReducedMotion]);

  // Smooth auto-playback loop for "Play Brand Film"
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.11; // ~9 second full cinema sequence
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, prefersReducedMotion]);

  const activeStageIndex =
    progress < 0.24 ? 0 : progress < 0.44 ? 1 : progress < 0.68 ? 2 : progress < 0.86 ? 3 : 4;
  const activeStage = STAGES[activeStageIndex];
  const logoRevealed = progress >= 0.82;

  const handleTogglePlay = () => {
    if (progress >= 0.98) {
      setProgress(0.02);
    }
    setIsPlaying((v) => !v);
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141312] py-20 text-[#F8F6F1] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#C6A66B] uppercase">
              Cinematic Brand Sequence
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-normal sm:text-4xl lg:text-5xl">
              From Singular Precision to{' '}
              <span className="italic text-[#DFC79A]">Luminous Harmony.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="cta-gold-glow inline-flex items-center gap-2.5 rounded-full bg-[#202020] px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-[#F8F6F1] uppercase transition-colors hover:bg-[#2C2A27] cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#C6A66B]" />
                  Pause Sequence
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#C6A66B]" />
                  Play Brand Film
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setProgress(0.08);
              }}
              aria-label="Restart sequence"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F6F1]/18 text-[#F8F6F1]/80 transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cinema Viewport */}
        <div className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-[#C6A66B]/25 bg-[#141312] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] sm:h-[560px] lg:h-[620px]">
          <PromoFilmScene
            progress={progress}
            isMobile={isMobile}
            reducedMotion={prefersReducedMotion}
          />

          {/* Subtle Cinema Letterbox Bars */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 h-8 bg-gradient-to-b from-black/60 to-transparent" />
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

          {/* Act 5 Cinematic Brand Logo Reveal */}
          <motion.div
            initial={false}
            animate={{
              opacity: logoRevealed ? 1 : 0,
              y: logoRevealed ? 0 : 18,
              scale: logoRevealed ? 1 : 0.96,
            }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
          >
            <div className="rounded-2xl border border-[#C6A66B]/30 bg-[#141312]/55 px-8 py-7 backdrop-blur-md sm:px-12 sm:py-9">
              <p className="font-serif text-3xl tracking-[0.34em] text-[#FFFFFF] uppercase sm:text-5xl">
                HAYA
              </p>
              <p className="mt-1.5 text-xs tracking-[0.36em] text-[#C6A66B] uppercase sm:text-sm">
                Dental Clinic
              </p>
              <div className="mx-auto my-4 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#C6A66B] to-transparent" />
              <p className="font-serif text-lg italic text-[#F8F6F1]/90 sm:text-xl">
                &ldquo;Your Smile. Our Art.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Bottom Stage Narrator & Progress */}
          <div className="absolute right-5 bottom-5 left-5 flex flex-col justify-between gap-4 sm:right-8 sm:bottom-7 sm:left-8 sm:flex-row sm:items-end">
            <div className="max-w-lg">
              <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C6A66B] uppercase">
                {activeStage.label}
              </p>
              <h3 className="mt-1 font-serif text-xl text-[#FFFFFF] sm:text-2xl">
                {activeStage.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F8F6F1]/72 sm:text-sm">
                {activeStage.caption}
              </p>
            </div>

            <div className="text-right font-mono text-xs text-[#DFC79A]/80">
              {Math.round(progress * 100)}% SEQUENCE
            </div>
          </div>
        </div>

        {/* Interactive Stage Selector Bar */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {STAGES.map((stage, idx) => {
            const active = idx === activeStageIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setProgress(stage.targetProgress);
                }}
                className={`rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#C6A66B] bg-[#C6A66B]/14 text-[#FFFFFF]'
                    : 'border-[#F8F6F1]/10 bg-[#FFFFFF]/[0.03] text-[#F8F6F1]/65 hover:border-[#F8F6F1]/25 hover:text-[#F8F6F1]'
                }`}
              >
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
                  {stage.label}
                </span>
                <span className="mt-1 block truncate text-xs font-medium">{stage.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
