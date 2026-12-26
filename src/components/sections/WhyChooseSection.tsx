'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ScanLine,
  Compass,
  Feather,
  Sparkles,
  MessageSquareHeart,
} from 'lucide-react';
import { WHY_CHOOSE_PILLARS, WhyChoosePillar } from '@/data/clinic';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

const ICON_MAP: Record<WhyChoosePillar['iconName'], React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  scan: ScanLine,
  compass: Compass,
  feather: Feather,
  sparkles: Sparkles,
  message: MessageSquareHeart,
};

export function WhyChooseSection() {
  const { prefersReducedMotion } = useMotionPreferences();

  return (
    <section
      id="why-haya"
      className="relative bg-[#202020] py-24 text-[#F8F6F1] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#C6A66B] uppercase">
              The Haya Standard
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-[#FFFFFF] sm:text-4xl lg:text-5xl">
              Why Discerning Patients Choose{' '}
              <span className="italic text-[#DFC79A]">Haya Dental Clinic.</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#F8F6F1]/70 lg:col-span-5 sm:text-base">
            Six foundational clinical commitments guide every consultation, diagnostic scan, and
            restoration—designed around your comfort, safety, and long-term confidence.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <motion.article
                key={pillar.index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-[#F8F6F1]/10 bg-[#FFFFFF]/[0.03] p-7 transition-all duration-300 hover:border-[#C6A66B]/55 hover:bg-[#FFFFFF]/[0.055]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C6A66B]/35 bg-[#C6A66B]/10 text-[#DFC79A] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs tracking-[0.22em] text-[#C6A66B]/80">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-normal text-[#FFFFFF]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8F6F1]/72">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#F8F6F1]/10 pt-4">
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C6A66B] uppercase">
                    {pillar.highlight}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
