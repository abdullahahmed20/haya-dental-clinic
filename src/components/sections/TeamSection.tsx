'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, X, Info } from 'lucide-react';
import { DENTIST_PLACEHOLDERS, DentistPlaceholderProfile } from '@/data/clinic';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

export function TeamSection() {
  const [selectedDoctor, setSelectedDoctor] = useState<DentistPlaceholderProfile | null>(null);
  const { prefersReducedMotion } = useMotionPreferences();

  return (
    <section
      id="team"
      className="relative bg-[#F8F6F1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
              Clinical Leadership
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-[#202020] sm:text-4xl lg:text-5xl">
              Meet Our <span className="italic text-[#9E7E43]">Dentists.</span>
            </h2>
          </div>

          <div className="inline-flex max-w-md items-start gap-2.5 rounded-2xl border border-[#C6A66B]/35 bg-[#FFFFFF]/80 px-4 py-3 text-xs leading-relaxed text-[#202020]/75">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7E43]" />
            <span>
              <strong>Clinician Placeholder Profiles:</strong> Real doctor names, degrees,
              licensing numbers, and verified years of experience will populate these slots once
              supplied by the clinic.
            </span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {DENTIST_PLACEHOLDERS.map((doctor) => (
            <DoctorTiltCard
              key={doctor.id}
              doctor={doctor}
              reducedMotion={prefersReducedMotion}
              onViewProfile={() => setSelectedDoctor(doctor)}
            />
          ))}
        </div>
      </div>

      {/* Dentist Profile Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDoctor(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#202020]/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="doctor-modal-name"
              className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl border border-[#C6A66B]/35 bg-[#F8F6F1] shadow-2xl md:grid-cols-5"
            >
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                aria-label="Close doctor profile"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#202020]/15 bg-[#FFFFFF] text-[#202020] hover:border-[#C6A66B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative min-h-[260px] bg-[#E9E1D5] md:col-span-2">
                <Image
                  src={selectedDoctor.portraitSrc}
                  alt={selectedDoctor.portraitAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 md:col-span-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A66B]/45 bg-[#FFFFFF] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#9E7E43] uppercase">
                  <Award className="h-3 w-3" />
                  {selectedDoctor.slotLabel}
                </span>

                <h3
                  id="doctor-modal-name"
                  className="mt-3 font-serif text-2xl font-normal text-[#202020]"
                >
                  {selectedDoctor.namePlaceholder}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-wide text-[#9E7E43]">
                  {selectedDoctor.specialization}
                </p>

                <dl className="mt-5 space-y-3 border-y border-[#202020]/10 py-4 text-xs">
                  <div>
                    <dt className="font-semibold tracking-[0.16em] text-[#202020]/55 uppercase">
                      Qualification
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#202020]">
                      {selectedDoctor.qualificationPlaceholder}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-[0.16em] text-[#202020]/55 uppercase">
                      Experience
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#202020]">
                      {selectedDoctor.experiencePlaceholder}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-sm leading-relaxed text-[#202020]/75">
                  {selectedDoctor.bioPlaceholder}
                </p>

                <div className="mt-6">
                  <a
                    href="#booking"
                    onClick={() => setSelectedDoctor(null)}
                    className="cta-gold-glow inline-flex items-center gap-2 rounded-full bg-[#202020] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Request Consultation
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A66B]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DoctorTiltCard({
  doctor,
  reducedMotion,
  onViewProfile,
}: {
  doctor: DentistPlaceholderProfile;
  reducedMotion: boolean;
  onViewProfile: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 7 });
  };

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#202020]/10 bg-[#FFFFFF] shadow-[0_20px_50px_-28px_rgba(32,32,32,0.22)] transition-shadow hover:border-[#C6A66B]/60 hover:shadow-[0_26px_65px_-24px_rgba(198,166,107,0.35)]"
    >
      <div>
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9E1D5]">
          <Image
            src={doctor.portraitSrc}
            alt={doctor.portraitAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202020]/50 via-transparent to-transparent" />
          <span className="absolute top-4 left-4 rounded-full border border-[#FFFFFF]/35 bg-[#202020]/70 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-[#DFC79A] uppercase backdrop-blur-md">
            {doctor.slotLabel}
          </span>
        </div>

        <div className="p-6">
          <h3 className="font-serif text-2xl font-normal text-[#202020]">
            {doctor.namePlaceholder}
          </h3>
          <p className="mt-1.5 text-xs font-semibold tracking-[0.14em] text-[#9E7E43] uppercase">
            {doctor.specialization}
          </p>
          <p className="mt-3 text-xs text-[#202020]/70">
            {doctor.qualificationPlaceholder}
          </p>
          <p className="mt-1 text-xs text-[#202020]/60">
            {doctor.experiencePlaceholder}
          </p>
        </div>
      </div>

      <div className="border-t border-[#202020]/8 px-6 py-4">
        <button
          type="button"
          onClick={onViewProfile}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#202020] uppercase transition-colors group-hover:text-[#9E7E43] cursor-pointer"
        >
          View Profile
          <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A66B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}
