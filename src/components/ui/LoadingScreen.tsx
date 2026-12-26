'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { goldenPulseLottie } from '@/lib/lottieData';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

const Lottie = dynamic(() => import('lottie-react').then((m) => m.Lottie), {
  ssr: false,
});

export function LoadingScreen() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quick = setTimeout(() => setVisible(false), 180);
      return () => clearTimeout(quick);
    }
    const timer = setTimeout(() => setVisible(false), 1650);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="haya-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#202020] text-[#F8F6F1] select-none"
          aria-label="Loading Haya Dental Clinic"
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(198,166,107,0.22) 0%, rgba(32,32,32,0) 58%)',
            }}
          />

          <div className="relative flex flex-col items-center">
            <div className="relative flex h-36 w-36 items-center justify-center">
              {!prefersReducedMotion && (
                <div className="pointer-events-none absolute inset-0">
                  <Lottie src={goldenPulseLottie} loop autoplay className="h-full w-full" />
                </div>
              )}

              {/* Animated HAYA Architectural Monogram */}
              <svg
                viewBox="0 0 120 120"
                className="h-20 w-20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M28 24V96M92 24V96M28 60C44 60 52 50 60 50C68 50 76 60 92 60"
                  stroke="#C6A66B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M42 74C49 82 71 82 78 74"
                  stroke="#F8F6F1"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.85, delay: 0.3, ease: 'easeOut' }}
                />
              </svg>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="mt-3 text-center"
            >
              <p className="font-serif text-2xl tracking-[0.34em] text-[#F8F6F1] uppercase sm:text-3xl">
                HAYA
              </p>
              <p className="mt-1.5 text-[11px] tracking-[0.36em] text-[#C6A66B] uppercase">
                Dental Clinic · Your Smile. Our Art.
              </p>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 h-[1px] w-44 origin-left bg-gradient-to-r from-transparent via-[#C6A66B] to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
