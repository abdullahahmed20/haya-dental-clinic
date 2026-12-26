'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const HeroToothScene = dynamic(
  () => import('@/components/3d/HeroToothScene').then((m) => m.HeroToothScene),
  { ssr: false }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const { prefersReducedMotion, isMobile } = useMotionPreferences();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#F8F6F1] via-[#F4EFE6] to-[#E9E1D5] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Real-time 3D Anatomical Tooth & Atmospheric WebGL Stage */}
      <HeroToothScene
        reducedMotion={prefersReducedMotion}
        isMobile={isMobile}
        scrollProgressRef={scrollProgressRef}
      />

      {/* Soft editorial vignette for effortless typography contrast */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(248,246,241,0.12) 0%, rgba(248,246,241,0.58) 72%, rgba(233,225,213,0.88) 100%)',
        }}
      />

      {/* Top Eyebrow & Animated Smile Harmonic Visualization */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#C6A66B]/45 bg-[#FFFFFF]/72 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#C6A66B]" />
          <span className="text-[11px] font-medium tracking-[0.26em] text-[#202020] uppercase">
            Haya Dental Clinic · Your Smile. Our Art.
          </span>
        </motion.div>

        {/* Animated Smile Curve Signature */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden items-center gap-3 rounded-full border border-[#202020]/10 bg-[#FFFFFF]/60 px-4 py-1.5 backdrop-blur-md md:flex"
        >
          <span className="text-[10px] tracking-[0.22em] text-[#202020]/70 uppercase">
            Smile Harmony Index
          </span>
          <svg viewBox="0 0 96 24" className="h-5 w-20" fill="none">
            <motion.path
              d="M6 7C26 21 70 21 90 7"
              stroke="#C6A66B"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.circle
              cx="48"
              cy="17"
              r="2.4"
              fill="#202020"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, duration: 0.4 }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Main Centered/Split Editorial Hero Overlay */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-end gap-8 px-5 pt-36 pb-4 sm:px-8 md:pt-48 lg:grid-cols-12 lg:items-center lg:pt-12">
        <div className="lg:col-span-6">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl leading-[1.04] font-normal tracking-[-0.015em] text-[#202020] sm:text-5xl md:text-6xl xl:text-[4.35rem]"
          >
            Rediscover the{' '}
            <span className="italic text-[#9E7E43]">Power</span> of Your Smile.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#202020]/78 sm:text-lg"
          >
            Exceptional dental care meets modern technology. Experience a new standard of
            confidence, comfort, and beautiful smiles.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#booking" variant="primary">
              Book Your Appointment
              <ArrowUpRight className="h-4 w-4 text-[#C6A66B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton href="#services" variant="secondary">
              Explore Our Treatments
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right-side floating specification callout on large screens */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="hidden lg:col-span-4 lg:col-start-9 lg:flex lg:flex-col lg:items-end"
        >
          <div className="w-full max-w-xs rounded-2xl border border-[#202020]/10 bg-[#FFFFFF]/68 p-5 backdrop-blur-xl shadow-[0_20px_50px_-24px_rgba(32,32,32,0.22)]">
            <div className="flex items-center justify-between border-b border-[#202020]/10 pb-3">
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#9E7E43] uppercase">
                Digital Smile Craft
              </span>
              <span className="h-2 w-2 rounded-full bg-[#C6A66B]" />
            </div>
            <p className="mt-3 font-serif text-lg leading-snug text-[#202020]">
              Precision 3D Diagnostics &amp; Ceramic Aesthetics
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#202020]/70">
              Move your cursor or scroll to inspect the interactive ceramic enamel model in real time.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#showcase"
          className="group inline-flex items-center gap-3 text-xs tracking-[0.22em] text-[#202020]/70 uppercase transition-colors hover:text-[#202020]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#202020]/20 bg-[#FFFFFF]/65 transition-all group-hover:border-[#C6A66B] group-hover:bg-[#FFFFFF]">
            <ArrowDown className="h-4 w-4 text-[#9E7E43] transition-transform group-hover:translate-y-0.5" />
          </span>
          <span>Scroll to Experience the Film</span>
        </a>

        <p className="hidden text-[11px] tracking-[0.24em] text-[#202020]/55 uppercase sm:block">
          Warm Ivory · Champagne Gold · Precision Care
        </p>
      </div>
    </section>
  );
}
