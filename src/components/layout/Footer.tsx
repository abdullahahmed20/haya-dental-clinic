'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, X } from 'lucide-react';
import { CLINIC_INFO, DENTAL_SERVICES } from '@/data/clinic';

export function Footer() {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#202020] pt-20 pb-12 text-[#F8F6F1]">
      {/* Animated Champagne Gold Hairline */}
      <div className="mx-auto mb-16 max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] w-full origin-left bg-gradient-to-r from-[#C6A66B] via-[#DFC79A] to-transparent"
        />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand Identity */}
        <div className="lg:col-span-4">
          <p className="font-serif text-2xl tracking-[0.26em] text-[#FFFFFF] uppercase">
            HAYA DENTAL CLINIC
          </p>
          <p className="mt-2 text-[11px] tracking-[0.28em] text-[#C6A66B] uppercase">
            {CLINIC_INFO.tagline}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F6F1]/70">
            {CLINIC_INFO.footerStatement}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#C6A66B]/45 px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-[#DFC79A] uppercase transition-all hover:bg-[#C6A66B] hover:text-[#202020] cursor-pointer"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#C6A66B] uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F1]/75">
            {[
              { label: 'About Clinic', href: '#about' },
              { label: 'Brand Film', href: '#showcase' },
              { label: 'Smile Design Lab', href: '#transformation' },
              { label: 'Meet Our Dentists', href: '#team' },
              { label: 'Clinic Gallery', href: '#gallery' },
              { label: 'Book Appointment', href: '#booking' },
            ].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-[#DFC79A]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#C6A66B] uppercase">
            Our Services
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#F8F6F1]/75 sm:grid-cols-2 lg:grid-cols-1">
            {DENTAL_SERVICES.slice(0, 6).map((service) => (
              <li key={service.id}>
                <a href="#services" className="transition-colors hover:text-[#DFC79A]">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#C6A66B] uppercase">
            Contact &amp; Social
          </h3>
          <div className="mt-4 space-y-2.5 text-sm text-[#F8F6F1]/75">
            <p>{CLINIC_INFO.addressPlaceholder}</p>
            <p className="text-xs text-[#F8F6F1]/60">{CLINIC_INFO.cityPlaceholder}</p>
            <p>
              <a href={CLINIC_INFO.phoneHref} className="transition-colors hover:text-[#DFC79A]">
                {CLINIC_INFO.phonePlaceholder}
              </a>
            </p>
            <p className="text-xs text-[#F8F6F1]/60">{CLINIC_INFO.emailPlaceholder}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {CLINIC_INFO.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                title={s.note}
                className="rounded-full border border-[#F8F6F1]/18 px-3.5 py-1.5 text-xs tracking-wider text-[#F8F6F1]/80 transition-colors hover:border-[#C6A66B] hover:text-[#DFC79A]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Row */}
      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-[#F8F6F1]/10 px-5 pt-8 text-xs text-[#F8F6F1]/55 sm:flex-row sm:items-center sm:px-8">
        <p>&copy; {new Date().getFullYear()} HAYA DENTAL CLINIC. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="transition-colors hover:text-[#DFC79A] cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('terms')}
            className="transition-colors hover:text-[#DFC79A] cursor-pointer"
          >
            Terms &amp; Conditions
          </button>
        </div>
      </div>

      {/* Legal Info Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="relative w-full max-w-lg rounded-3xl border border-[#C6A66B]/30 bg-[#F8F6F1] p-7 text-[#202020] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#202020]/15 bg-[#FFFFFF] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-serif text-2xl">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#202020]/80">
                {legalModal === 'privacy'
                  ? 'Appointment details submitted through Haya Dental Clinic are transmitted exclusively to schedule your requested consultation and are never sold or shared with third-party marketers. Replace this summary with your clinic’s jurisdiction-compliant patient privacy notice prior to public launch.'
                  : 'All clinical service descriptions and digital smile simulations presented on this website are for informational and illustrative purposes only and do not constitute a medical diagnosis or guaranteed treatment outcome. Final clinical suitability is determined during an in-person dental examination.'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
