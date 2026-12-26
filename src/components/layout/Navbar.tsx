'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Smile Lab', href: '#transformation' },
  { label: 'Team', href: '#team' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#202020]/8 bg-[#F8F6F1]/86 py-3.5 backdrop-blur-xl shadow-[0_8px_30px_-18px_rgba(32,32,32,0.18)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#hero"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B] rounded-md"
            aria-label="Haya Dental Clinic Home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A66B]/60 bg-[#FFFFFF]/80 transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none">
                <path
                  d="M11 9V31M29 9V31M11 20C16 20 18 17 20 17C22 17 24 20 29 20"
                  stroke="#C6A66B"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M15 25C17.5 27.5 22.5 27.5 25 25"
                  stroke="#202020"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <span className="block font-serif text-lg leading-none tracking-[0.22em] text-[#202020] uppercase sm:text-xl">
                HAYA
              </span>
              <span className="mt-0.5 block text-[9px] tracking-[0.3em] text-[#9E7E43] uppercase">
                Dental Clinic
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs font-medium tracking-[0.18em] text-[#202020]/80 uppercase transition-colors hover:text-[#202020] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#C6A66B] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <MagneticButton href="#booking" variant="primary" className="px-5 py-2.5 text-xs">
              Book Appointment
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A66B]" />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#202020]/15 bg-[#FFFFFF]/75 text-[#202020] backdrop-blur-md transition-colors hover:border-[#C6A66B] lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#202020] px-6 py-8 text-[#F8F6F1] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-serif text-xl tracking-[0.26em] uppercase">HAYA</span>
                <span className="block text-[10px] tracking-[0.28em] text-[#C6A66B] uppercase">
                  Dental Clinic
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F6F1]/20 text-[#F8F6F1]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className="font-serif text-3xl tracking-wide text-[#F8F6F1] transition-colors hover:text-[#C6A66B]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#F8F6F1]/12 pt-6">
              <p className="mb-4 text-xs tracking-[0.24em] text-[#C6A66B] uppercase">
                Your Smile. Our Art.
              </p>
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="cta-gold-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A66B] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#202020] uppercase"
              >
                Book Your Appointment
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
