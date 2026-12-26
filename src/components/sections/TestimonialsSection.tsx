'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '@/data/clinic';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const { prefersReducedMotion } = useMotionPreferences();
  const current = TESTIMONIAL_SLOTS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIAL_SLOTS.length);

  return (
    <section
      id="testimonials"
      className="relative bg-[#F8F6F1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
            Authentic Patient Voices
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-[#202020] sm:text-4xl lg:text-5xl">
            Verified Patient <span className="italic text-[#9E7E43]">Experiences.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#202020]/65 sm:text-sm">
            We publish only genuine patient feedback supplied directly by Haya Dental Clinic with
            explicit patient consent. No fabricated testimonials appear on this site.
          </p>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-[#C6A66B]/30 bg-[#FFFFFF] p-7 shadow-[0_24px_60px_-28px_rgba(32,32,32,0.2)] sm:p-12">
          <div className="flex items-center justify-between border-b border-[#202020]/8 pb-5">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#9E7E43] uppercase">
              <ShieldCheck className="h-4 w-4 text-[#C6A66B]" />
              {current.statusLabel}
            </span>
            <Quote className="h-6 w-6 text-[#C6A66B]/50" />
          </div>

          <div className="relative min-h-[175px] py-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-xl leading-relaxed text-[#202020] sm:text-2xl">
                  &ldquo;{current.reviewPlaceholder}&rdquo;
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#202020]">
                      {current.patientNamePlaceholder}
                    </p>
                    <p className="mt-0.5 text-xs tracking-wide text-[#9E7E43]">
                      {current.treatmentTag}
                    </p>
                  </div>

                  <span className="rounded-full border border-[#202020]/10 bg-[#F8F6F1] px-3.5 py-1.5 text-[11px] font-medium text-[#202020]/70">
                    {current.ratingNote}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between border-t border-[#202020]/8 pt-5">
            <div className="flex items-center gap-2">
              {TESTIMONIAL_SLOTS.map((slot, i) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View testimonial slot ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === index ? 'w-8 bg-[#C6A66B]' : 'w-2 bg-[#202020]/20 hover:bg-[#C6A66B]/60'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#202020]/15 text-[#202020] transition-colors hover:border-[#C6A66B] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#202020]/15 text-[#202020] transition-colors hover:border-[#C6A66B] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
