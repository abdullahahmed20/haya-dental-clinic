'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, ChevronLeft, ChevronRight, X, Camera } from 'lucide-react';
import { CLINIC_GALLERY, GalleryItem } from '@/data/clinic';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

const FILTERS = ['All', 'Interiors', 'Technology', 'Treatment Suites', 'Hospitality'] as const;

export function GallerySection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { prefersReducedMotion } = useMotionPreferences();

  const items =
    filter === 'All'
      ? CLINIC_GALLERY
      : CLINIC_GALLERY.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeLightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative bg-[#FFFFFF] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
              Architectural Environment
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-[#202020] sm:text-4xl lg:text-5xl">
              Our Clinic <span className="italic text-[#9E7E43]">Gallery.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-all cursor-pointer ${
                    active
                      ? 'bg-[#202020] text-[#FFFFFF]'
                      : 'border border-[#202020]/12 bg-[#F8F6F1] text-[#202020]/75 hover:border-[#C6A66B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {items.map((item, idx) => {
            const colSpan =
              item.aspect === 'wide'
                ? 'md:col-span-7'
                : item.aspect === 'tall'
                  ? 'md:col-span-5'
                  : 'md:col-span-5';

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65 }}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative min-h-[320px] overflow-hidden rounded-3xl border border-[#202020]/10 bg-[#E9E1D5] cursor-pointer sm:min-h-[380px] ${colSpan}`}
              >
                {item.src ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <ArchitecturalSlotVisual item={item} />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202020]/82 via-[#202020]/20 to-transparent transition-opacity duration-300" />

                <div className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/30 bg-[#202020]/50 text-[#FFFFFF] opacity-85 backdrop-blur-md transition-all group-hover:scale-110 group-hover:border-[#C6A66B]">
                  <Expand className="h-4 w-4" />
                </div>

                <div className="absolute right-6 bottom-6 left-6 text-[#FFFFFF]">
                  <span className="inline-block rounded-full border border-[#C6A66B]/60 bg-[#202020]/55 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#DFC79A] uppercase backdrop-blur-md">
                    {item.category}
                  </span>
                  <h3 className="mt-2.5 font-serif text-2xl font-normal sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#F8F6F1]/80 sm:text-sm">
                    {item.caption}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#141312]/90 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F8F6F1]/25 bg-[#202020] text-[#FFFFFF] hover:border-[#C6A66B] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev - 1 + items.length) % items.length
                );
              }}
              aria-label="Previous gallery item"
              className="absolute left-4 hidden h-12 w-12 items-center justify-center rounded-full border border-[#F8F6F1]/20 bg-[#202020]/80 text-[#FFFFFF] hover:border-[#C6A66B] sm:flex cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={activeLightboxItem.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl border border-[#C6A66B]/30 bg-[#202020]"
            >
              <div className="relative aspect-[16/10] w-full bg-[#191816]">
                {activeLightboxItem.src ? (
                  <Image
                    src={activeLightboxItem.src}
                    alt={activeLightboxItem.alt}
                    fill
                    sizes="90vw"
                    className="object-cover"
                  />
                ) : (
                  <ArchitecturalSlotVisual item={activeLightboxItem} />
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 p-6 text-[#F8F6F1] sm:flex-row sm:items-center sm:px-8">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C6A66B] uppercase">
                    {activeLightboxItem.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl text-[#FFFFFF]">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#F8F6F1]/75">
                    {activeLightboxItem.caption}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-[#DFC79A]">
                  {(lightboxIndex ?? 0) + 1} / {items.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % items.length
                );
              }}
              aria-label="Next gallery item"
              className="absolute right-4 hidden h-12 w-12 items-center justify-center rounded-full border border-[#F8F6F1]/20 bg-[#202020]/80 text-[#FFFFFF] hover:border-[#C6A66B] sm:flex cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ArchitecturalSlotVisual({ item }: { item: GalleryItem }) {
  const isBlueprint = item.studioMode === 'suite-blueprint';

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center p-8 ${
        isBlueprint
          ? 'bg-gradient-to-br from-[#23211E] via-[#2D2A25] to-[#1A1917] text-[#F8F6F1]'
          : 'bg-gradient-to-br from-[#E9E1D5] via-[#F8F6F1] to-[#DFD3C0] text-[#202020]'
      }`}
    >
      {/* Architectural Blueprint / Spatial Grid Lines */}
      <svg
        viewBox="0 0 400 220"
        className="h-44 w-full max-w-md opacity-70"
        fill="none"
      >
        <rect
          x="24"
          y="20"
          width="352"
          height="180"
          rx="18"
          stroke="#C6A66B"
          strokeOpacity="0.45"
          strokeDasharray="6 4"
        />
        {isBlueprint ? (
          <>
            <path d="M90 140C125 90 250 90 295 140" stroke="#DFC79A" strokeWidth="1.6" />
            <rect x="135" y="76" width="130" height="44" rx="22" stroke="#F8F6F1" strokeOpacity="0.6" />
            <circle cx="315" cy="72" r="24" stroke="#C6A66B" strokeWidth="1.4" />
            <path d="M315 56V88M299 72H331" stroke="#C6A66B" strokeWidth="1.2" />
          </>
        ) : (
          <>
            <circle cx="150" cy="110" r="46" stroke="#C6A66B" strokeWidth="1.5" />
            <circle cx="250" cy="110" r="46" stroke="#202020" strokeOpacity="0.35" strokeWidth="1.2" />
            <path d="M120 155H280" stroke="#C6A66B" strokeWidth="1.4" />
          </>
        )}
      </svg>

      <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-black/15 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#C6A66B] uppercase backdrop-blur-sm">
        <Camera className="h-3 w-3" />
        Photography Slot Ready
      </div>
    </div>
  );
}
