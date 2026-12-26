import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HAYA DENTAL CLINIC | Your Smile. Our Art.',
  description:
    'Exceptional dental care meets modern technology at HAYA DENTAL CLINIC. Cosmetic dentistry, clear aligners, veneers, implants, and digital smile design.',
  keywords: [
    'Haya Dental Clinic',
    'Cosmetic Dentistry',
    'Dental Veneers',
    'Clear Aligners',
    'Dental Implants',
    'Teeth Whitening',
    'Smile Makeover',
  ],
  openGraph: {
    title: 'HAYA DENTAL CLINIC — Rediscover the Power of Your Smile',
    description:
      'Experience luxury cosmetic and restorative dentistry guided by 3D digital precision.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Schema.org markup ready for verified clinic details
  const clinicSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: 'HAYA DENTAL CLINIC',
    alternateName: "Haya's Dental Care",
    slogan: 'Your Smile. Our Art.',
    description:
      'Modern cosmetic, restorative, orthodontic, and preventive dental care on Main Adyala Road, Rawalpindi.',
    telephone: '+92 303 5452839',
    hasMap: 'https://maps.app.goo.gl/mi2Hv8QpqTfofXtS9',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 102, Basement D, Awami Plaza, Main Adyala Road',
      addressLocality: 'Rawalpindi',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.53446,
      longitude: 73.0525955,
    },
    medicalSpecialty: [
      'Cosmetic Dentistry',
      'Orthodontics',
      'Prosthodontics',
      'Endodontics',
      'Pediatric Dentistry',
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-[#F8F6F1] font-sans text-[#202020] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#202020] focus:px-5 focus:py-2.5 focus:text-xs focus:text-[#FFFFFF]"
        >
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
        />
      </body>
    </html>
  );
}
