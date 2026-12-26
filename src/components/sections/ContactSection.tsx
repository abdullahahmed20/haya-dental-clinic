'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '@/data/clinic';

export function ContactSection() {
  const mapsEmbedUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || CLINIC_INFO.googleMapsEmbedUrl;
  const whatsappUrl = CLINIC_INFO.whatsappNumberPlaceholder
    ? `https://wa.me/${CLINIC_INFO.whatsappNumberPlaceholder}`
    : '#booking';
  const hasRealEmail = !CLINIC_INFO.emailPlaceholder.startsWith('[');

  return (
    <section
      id="contact"
      className="relative bg-[#FFFFFF] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E7E43] uppercase">
            Visit &amp; Concierge Contact
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-[#202020] sm:text-4xl lg:text-5xl">
            Connect With <span className="italic text-[#9E7E43]">Haya Dental Clinic.</span>
          </h2>
          <p className="mt-3 text-sm text-[#202020]/70">
            Visit us at {CLINIC_INFO.mapsListingName} on Main Adyala Road, Rawalpindi, or reach our
            team directly by telephone, WhatsApp, or online appointment request.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#202020]/10 bg-[#F8F6F1] p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A66B]" />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] text-[#9E7E43] uppercase">
                    Clinic Address
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#202020]">
                    {CLINIC_INFO.addressPlaceholder}
                  </p>
                  <p className="mt-0.5 text-xs text-[#202020]/70">
                    {CLINIC_INFO.cityPlaceholder}
                  </p>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E7E43] hover:underline"
                  >
                    Get Directions on Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3.5 border-t border-[#202020]/10 pt-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A66B]" />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] text-[#9E7E43] uppercase">
                    Telephone &amp; Email
                  </h3>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="mt-1.5 inline-block text-sm font-medium text-[#202020] transition-colors hover:text-[#9E7E43]"
                  >
                    {CLINIC_INFO.phonePlaceholder}
                  </a>
                  <p className="mt-1 text-xs text-[#202020]/65">
                    {CLINIC_INFO.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3.5 border-t border-[#202020]/10 pt-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A66B]" />
                <div className="w-full">
                  <h3 className="text-xs font-semibold tracking-[0.18em] text-[#9E7E43] uppercase">
                    Opening Hours
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#202020]/80">
                    {CLINIC_INFO.openingHours.map((row) => (
                      <li key={row.days} className="flex justify-between gap-4">
                        <span className="font-medium text-[#202020]">{row.days}</span>
                        <span className="text-right">{row.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp & Call Row */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target={CLINIC_INFO.whatsappNumberPlaceholder ? '_blank' : undefined}
                rel={CLINIC_INFO.whatsappNumberPlaceholder ? 'noopener noreferrer' : undefined}
                className="cta-gold-glow inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#202020] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#2F2D2A]"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
                {CLINIC_INFO.whatsappNumberPlaceholder
                  ? 'Chat on WhatsApp'
                  : 'WhatsApp Concierge (Number Pending)'}
              </a>
              <a
                href={hasRealEmail ? `mailto:${CLINIC_INFO.emailPlaceholder}` : CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#202020]/15 bg-[#F8F6F1] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#202020] uppercase transition-colors hover:border-[#C6A66B]"
              >
                {hasRealEmail ? (
                  <>
                    <Mail className="h-4 w-4 text-[#9E7E43]" />
                    Email
                  </>
                ) : (
                  <>
                    <Phone className="h-4 w-4 text-[#9E7E43]" />
                    Call Clinic
                  </>
                )}
              </a>
            </div>
          </div>

          {/* Live Embedded Google Map */}
          <div className="relative overflow-hidden rounded-3xl border border-[#202020]/10 bg-[#E9E1D5]/45 lg:col-span-7">
            <iframe
              title="Haya's Dental Care — Rawalpindi Google Map"
              src={mapsEmbedUrl}
              className="h-full min-h-[400px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/50 bg-[#202020]/90 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#F8F6F1] uppercase shadow-lg backdrop-blur-md transition-colors hover:bg-[#202020]"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5 text-[#C6A66B]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
