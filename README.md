# HAYA DENTAL CLINIC — Luxury 3D Web Experience

> **"Your Smile. Our Art."**

A bespoke, production-ready Next.js + Three.js + GSAP + Framer Motion + Lenis website designed for **HAYA DENTAL CLINIC**.

## Technology Stack
- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 with Warm Ivory (`#F8F6F1`), Champagne Gold (`#C6A66B`), Soft Beige (`#E9E1D5`), Deep Charcoal (`#202020`), and Pure White (`#FFFFFF`) tokens
- **Real-Time 3D & Shaders**: Three.js, React Three Fiber, Drei, custom GLSL caustic & particle shaders
- **Motion & Choreography**: GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion, Lottie (`lottie-react`)
- **Typography**: `Cormorant Garamond` (editorial serif) + `Plus Jakarta Sans` (body sans)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Clinic Configuration Before Launch

1. **Appointment Dispatch (`.env.local`)**:
   Copy `.env.example` to `.env.local` and configure either:
   - `RESEND_API_KEY`, `BOOKING_FROM_EMAIL`, `BOOKING_TO_EMAIL` for email dispatch, **or**
   - `BOOKING_WEBHOOK_URL` to connect your clinic CRM / booking system.
   *(If neither is configured, the booking API returns an honest `503` notice rather than faking a confirmation.)*
2. **Google Maps**:
   Set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` in `.env.local` to your verified Google Maps Embed URL.
3. **Verified Clinic Content (`src/data/clinic.ts`)**:
   - Update `CLINIC_INFO` (address, telephone, WhatsApp digits, email, opening hours, social URLs).
   - Replace `DENTIST_PLACEHOLDERS` with verified clinician names, credentials, portraits, and experience.
   - Populate `TESTIMONIAL_SLOTS` only with authentic patient reviews supplied with written patient consent.
   - Add additional verified clinic photography to `public/images/` and `CLINIC_GALLERY`.
