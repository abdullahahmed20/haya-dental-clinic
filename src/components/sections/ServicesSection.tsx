'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, X, Check } from 'lucide-react';
import { DENTAL_SERVICES, DentalService } from '@/data/clinic';
import { ServiceVisualIllustration } from './ServiceVisuals';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

interface ServicesSectionProps {
  onSelectTreatmentForBooking: (treatmentTitle: string) => void;
}

const CATEGORIES = ['All', 'Aesthetic', 'Restorative', 'Orthodontics', 'Preventive', 'Pediatric'] as const;

export function ServicesSection({ onSelectTreatmentForBooking }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeService, setActiveService] = useState<DentalService | null>(null);
  const { prefersReducedMotion } = useMotionPreferences();

  const filteredServices =
    selectedCategory === 'All'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="services"
      className="relative bg-[#FFFFFF] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
              Curated Clinical Disciplines
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-[#202020] sm:text-4xl lg:text-5xl">
              Comprehensive Dental Artistry &amp;{' '}
              <span className="italic text-[#9E7E43]">Precision Care.</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter dental services">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-all cursor-pointer ${
                    active
                      ? 'bg-[#202020] text-[#FFFFFF] shadow-sm'
                      : 'border border-[#202020]/12 bg-[#F8F6F1] text-[#202020]/75 hover:border-[#C6A66B] hover:text-[#202020]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Staggered Editorial Grid (non-uniform vertical rhythm on desktop) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, index) => {
            // Subtle architectural stagger on middle column & featured span
            const staggerOffset =
              index % 3 === 1
                ? 'lg:translate-y-6'
                : index % 3 === 2
                  ? 'lg:translate-y-12'
                  : '';

            return (
              <ServiceTiltCard
                key={service.id}
                service={service}
                staggerClass={staggerOffset}
                reducedMotion={prefersReducedMotion}
                onLearnMore={() => setActiveService(service)}
              />
            );
          })}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#202020]/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#C6A66B]/30 bg-[#F8F6F1] p-6 shadow-2xl sm:p-9"
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close treatment details"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#202020]/12 bg-[#FFFFFF] text-[#202020] transition-colors hover:border-[#C6A66B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-[#FFFFFF] px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#9E7E43] uppercase">
                {activeService.accentNumber} · {activeService.category}
              </span>

              <h3
                id="service-modal-title"
                className="mt-4 font-serif text-3xl font-normal text-[#202020] sm:text-4xl"
              >
                {activeService.title}
              </h3>
              <p className="mt-2 font-serif text-lg italic text-[#9E7E43]">
                {activeService.tagline}
              </p>

              <div className="mt-6">
                <ServiceVisualIllustration variant={activeService.visualVariant} />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#202020]/82 sm:text-base">
                {activeService.detailedOverview}
              </p>

              <div className="mt-6 rounded-2xl border border-[#202020]/10 bg-[#FFFFFF]/80 p-5">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9E7E43] uppercase">
                  Patient Comfort Standard
                </p>
                <p className="mt-1.5 text-sm text-[#202020]/80">{activeService.comfortProtocol}</p>
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#202020]/60 uppercase">
                  Common Considerations
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeService.idealFor.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#202020]/10 bg-[#FFFFFF] px-3.5 py-1.5 text-xs text-[#202020]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#C6A66B]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#202020]/10 pt-6">
                <p className="text-xs text-[#202020]/60">
                  Individual suitability is confirmed after a clinical consultation.
                </p>
                <a
                  href="#booking"
                  onClick={() => {
                    onSelectTreatmentForBooking(activeService.title);
                    setActiveService(null);
                  }}
                  className="cta-gold-glow inline-flex items-center gap-2 rounded-full bg-[#202020] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#2F2C29]"
                >
                  Book Consultation
                  <ArrowUpRight className="h-4 w-4 text-[#C6A66B]" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ServiceTiltCard({
  service,
  staggerClass,
  reducedMotion,
  onLearnMore,
}: {
  service: DentalService;
  staggerClass: string;
  reducedMotion: boolean;
  onLearnMore: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 8 });
  };

  const onMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={`group relative flex flex-col justify-between rounded-3xl border border-[#202020]/10 bg-[#F8F6F1] p-6 transition-shadow duration-300 hover:border-[#C6A66B]/65 hover:shadow-[0_26px_60px_-24px_rgba(198,166,107,0.38)] ${staggerClass}`}
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <span className="font-mono text-xs tracking-[0.2em] text-[#9E7E43]">
            {service.accentNumber}
          </span>
          <span className="rounded-full border border-[#202020]/10 bg-[#FFFFFF] px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-[#202020]/70 uppercase">
            {service.category}
          </span>
        </div>

        <ServiceVisualIllustration variant={service.visualVariant} />

        <h3 className="mt-6 font-serif text-2xl font-normal text-[#202020] transition-colors group-hover:text-[#9E7E43]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#202020]/75">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-[#202020]/8 pt-4">
        <button
          type="button"
          onClick={onLearnMore}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#202020] uppercase transition-colors group-hover:text-[#9E7E43] cursor-pointer"
        >
          Learn More
          <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A66B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <Sparkles className="h-3.5 w-3.5 text-[#C6A66B]/55 transition-opacity group-hover:opacity-100" />
      </div>
    </motion.article>
  );
}
