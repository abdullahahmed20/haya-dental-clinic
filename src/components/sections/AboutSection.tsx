'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const PHILOSOPHY_POINTS = [
  '3D digital diagnostics replace guesswork with calm, visual precision',
  'Unhurried appointments tailored around sensory comfort and transparent guidance',
  'Hand-layered ceramic aesthetics calibrated to your unique facial proportions',
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryImgRef = useRef<HTMLDivElement>(null);
  const secondaryImgRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (primaryImgRef.current) {
        gsap.fromTo(
          primaryImgRef.current,
          { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: primaryImgRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (secondaryImgRef.current) {
        gsap.fromTo(
          secondaryImgRef.current,
          { y: 36, opacity: 0 },
          {
            y: -16,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: secondaryImgRef.current,
              start: 'top 86%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F6F1] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Asymmetric Editorial Visuals */}
        <div className="relative lg:col-span-6">
          <div
            ref={primaryImgRef}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#202020]/10 bg-[#E9E1D5] shadow-[0_28px_70px_-28px_rgba(32,32,32,0.28)]"
          >
            <Image
              src="/images/clinic-reception.jpg"
              alt="Architectural travertine and warm ivory reception sanctuary at Haya Dental Clinic"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202020]/25 via-transparent to-transparent" />
          </div>

          {/* Floating Overlapping Artistry Frame */}
          <div
            ref={secondaryImgRef}
            className="relative z-10 -mt-20 ml-auto w-[72%] overflow-hidden rounded-2xl border border-[#FFFFFF] bg-[#FFFFFF] p-2 shadow-[0_24px_60px_-20px_rgba(32,32,32,0.3)] sm:-mt-28 sm:w-[58%]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src="/images/clinic-artistry.jpg"
                alt="Precision ceramic dental artistry resting on warm travertine stone"
                fill
                sizes="(max-width: 1024px) 70vw, 28vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#9E7E43] uppercase">
                Craft &amp; Technology
              </span>
              <span className="font-serif text-xs italic text-[#202020]/70">
                Ceramic Precision
              </span>
            </div>
          </div>
        </div>

        {/* Editorial Copy & Trust Architecture */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
            About Haya Dental Clinic
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-normal text-[#202020] sm:text-4xl lg:text-5xl">
            Where Advanced Dentistry Meets{' '}
            <span className="italic text-[#9E7E43]">Beautiful Smiles.</span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#202020]/80 sm:text-lg">
            At HAYA DENTAL CLINIC, dentistry is practiced with the quiet calm of a private
            sanctuary and the precision of modern digital diagnostics. From the moment you step
            into our warm ivory lounge, every detail is intentionally designed to replace
            clinical anxiety with ease, clarity, and trust.
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#202020]/75">
            Our clinical philosophy pairs minimally invasive preservation with personalized
            aesthetic planning. Using optical 3D scanning, high-magnification care, and bespoke
            ceramic collaborations, we guide every patient through transparent options crafted
            specifically for their long-term oral health and confidence.
          </p>

          <ul className="mt-8 space-y-3.5 border-t border-[#202020]/10 pt-7">
            {PHILOSOPHY_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-[#202020]/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A66B]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="#services" variant="primary">
              Discover Our Services
              <ArrowUpRight className="h-4 w-4 text-[#C6A66B]" />
            </MagneticButton>
            <a
              href="#team"
              className="text-xs font-semibold tracking-[0.2em] text-[#202020] uppercase underline decoration-[#C6A66B]/60 underline-offset-8 transition-colors hover:text-[#9E7E43]"
            >
              Meet the Specialists
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
