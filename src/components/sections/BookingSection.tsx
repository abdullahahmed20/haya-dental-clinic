'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  Shield,
  Loader2,
} from 'lucide-react';
import { DENTAL_SERVICES } from '@/data/clinic';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

interface BookingSectionProps {
  preselectedTreatment: string;
}

const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
];

export function BookingSection({ preselectedTreatment }: BookingSectionProps) {
  const { prefersReducedMotion } = useMotionPreferences();
  const openedAtRef = useRef<number>(Date.now());
  const [todayMin, setTodayMin] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    treatment: preselectedTreatment || DENTAL_SERVICES[0].title,
    preferredDate: '',
    preferredTime: '10:30 AM',
    message: '',
    website: '', // Honeypot
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    | { type: 'idle' }
    | { type: 'submitting' }
    | { type: 'success'; message: string }
    | { type: 'unconfigured'; message: string }
    | { type: 'error'; message: string }
  >({ type: 'idle' });

  useEffect(() => {
    setTodayMin(new Date().toISOString().split('T')[0]);
    openedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (preselectedTreatment) {
      setForm((prev) => ({ ...prev, treatment: preselectedTreatment }));
    }
  }, [preselectedTreatment]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d\s().-]{7,24}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.treatment) {
      nextErrors.treatment = 'Please select a dental treatment.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }
    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'submitting' });

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          formOpenedAt: openedAtRef.current,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setStatus({
          type: 'success',
          message:
            data.message ||
            'Your appointment request has been sent to Haya Dental Clinic.',
        });
        setForm({
          fullName: '',
          phone: '',
          email: '',
          treatment: DENTAL_SERVICES[0].title,
          preferredDate: '',
          preferredTime: '10:30 AM',
          message: '',
          website: '',
        });
        return;
      }

      if (res.status === 503 && data.code === 'BOOKING_BACKEND_UNCONFIGURED') {
        setStatus({
          type: 'unconfigured',
          message:
            data.error ||
            'Online booking dispatch requires clinic email/webhook configuration before confirming reservations.',
        });
        return;
      }

      setStatus({
        type: 'error',
        message: data.error || 'Unable to submit booking request. Please try again.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending request. Please try again or contact the clinic directly.',
      });
    }
  };

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-gradient-to-b from-[#E9E1D5]/60 to-[#F8F6F1] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        {/* Left Editorial Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
            Private Concierge Scheduling
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-[#202020] sm:text-4xl lg:text-5xl">
            Reserve Your <span className="italic text-[#9E7E43]">Private Consultation.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#202020]/78 sm:text-base">
            Select your preferred treatment and desired time window. Our patient concierge will
            confirm clinical availability and walk you through what to expect prior to arrival.
          </p>

          <div className="mt-8 space-y-4 rounded-3xl border border-[#202020]/10 bg-[#FFFFFF]/75 p-6 backdrop-blur-md">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 text-[#C6A66B]" />
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#202020] uppercase">
                  Thoughtful Pacing
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#202020]/70">
                  Every first visit reserves unhurried time for 3D digital diagnostics and
                  transparent treatment conversation.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-t border-[#202020]/8 pt-4">
              <Shield className="mt-0.5 h-5 w-5 text-[#C6A66B]" />
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#202020] uppercase">
                  Privacy &amp; Spam Protection
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#202020]/70">
                  Validated server-side via Next.js API with anti-spam safeguards and direct
                  concierge dispatch when connected.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Form Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="rounded-3xl border border-[#C6A66B]/30 bg-[#FFFFFF] p-6 shadow-[0_28px_70px_-28px_rgba(32,32,32,0.22)] sm:p-10 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot field (hidden from real users) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#202020]/75 uppercase"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-xl border border-[#202020]/15 bg-[#F8F6F1]/65 px-4 py-3 text-sm text-[#202020] outline-none transition-colors focus:border-[#C6A66B] focus:bg-[#FFFFFF]"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#202020]/75 uppercase"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+00 000 000 0000"
                  className="mt-2 w-full rounded-xl border border-[#202020]/15 bg-[#F8F6F1]/65 px-4 py-3 text-sm text-[#202020] outline-none transition-colors focus:border-[#C6A66B] focus:bg-[#FFFFFF]"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#202020]/75 uppercase"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[#202020]/15 bg-[#F8F6F1]/65 px-4 py-3 text-sm text-[#202020] outline-none transition-colors focus:border-[#C6A66B] focus:bg-[#FFFFFF]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="treatment"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#202020]/75 uppercase"
                >
                  Select Dental Treatment *
                </label>
                <select
                  id="treatment"
                  required
                  value={form.treatment}
                  onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#202020]/15 bg-[#F8F6F1]/65 px-4 py-3 text-sm text-[#202020] outline-none transition-colors focus:border-[#C6A66B] focus:bg-[#FFFFFF]"
                >
                  {DENTAL_SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="General Dental Consultation">General Dental Consultation</option>
                </select>
                {errors.treatment && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.treatment}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="preferredDate"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#202020]/75 uppercase"
                >
                  Preferred Appointment Date *
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  min={todayMin}
                  required
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#202020]/15 bg-[#F8F6F1]/65 px-4 py-3 text-sm text-[#202020] outline-none transition-colors focus:border-[#C6A66B] focus:bg-[#FFFFFF]"
                />
                {errors.preferredDate && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.preferredDate}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="preferredTime"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#202020]/75 uppercase"
                >
                  Preferred Time *
                </label>
                <div className="relative mt-2">
                  <Clock className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#9E7E43]" />
                  <select
                    id="preferredTime"
                    required
                    value={form.preferredTime}
                    onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                    className="w-full rounded-xl border border-[#202020]/15 bg-[#F8F6F1]/65 py-3 pr-4 pl-10 text-sm text-[#202020] outline-none transition-colors focus:border-[#C6A66B] focus:bg-[#FFFFFF]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.preferredTime && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.preferredTime}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[11px] font-semibold tracking-[0.18em] text-[#202020]/75 uppercase"
              >
                Additional Message
              </label>
              <textarea
                id="message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share any goals, sensitivity notes, or preferred contact method..."
                className="mt-2 w-full rounded-xl border border-[#202020]/15 bg-[#F8F6F1]/65 px-4 py-3 text-sm text-[#202020] outline-none transition-colors focus:border-[#C6A66B] focus:bg-[#FFFFFF]"
              />
            </div>

            {/* Submission Feedback Banners */}
            {status.type === 'success' && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <p>{status.message}</p>
              </div>
            )}

            {status.type === 'unconfigured' && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-[#C6A66B]/60 bg-[#F8F6F1] p-4 text-xs leading-relaxed text-[#202020]"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7E43]" />
                <div>
                  <p className="font-semibold text-[#202020]">
                    Booking Backend Not Yet Connected
                  </p>
                  <p className="mt-1 text-[#202020]/75">{status.message}</p>
                </div>
              </div>
            )}

            {status.type === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-red-700/25 bg-red-50 p-4 text-sm text-red-900"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                <p>{status.message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="cta-gold-glow inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#202020] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-all hover:bg-[#2E2C29] disabled:opacity-60 cursor-pointer"
            >
              {status.type === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#C6A66B]" />
                  Submitting Request...
                </>
              ) : (
                <>
                  Book My Appointment
                  <Send className="h-4 w-4 text-[#C6A66B]" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
