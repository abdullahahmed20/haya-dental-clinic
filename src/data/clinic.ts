export interface DentalService {
  id: string;
  slug: string;
  title: string;
  category: 'Aesthetic' | 'Restorative' | 'Orthodontics' | 'Preventive' | 'Pediatric';
  tagline: string;
  shortDescription: string;
  detailedOverview: string;
  comfortProtocol: string;
  idealFor: string[];
  visualVariant: 'ceramic' | 'radiance' | 'implant' | 'endodontic' | 'orthodontic' | 'aligner' | 'veneer' | 'hygiene' | 'pediatric' | 'makeover';
  accentNumber: string;
}

export interface DentistPlaceholderProfile {
  id: string;
  slotLabel: string;
  namePlaceholder: string;
  qualificationPlaceholder: string;
  specialization: string;
  experiencePlaceholder: string;
  portraitSrc: string;
  portraitAlt: string;
  bioPlaceholder: string;
  isPlaceholder: true;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interiors' | 'Treatment Suites' | 'Technology' | 'Hospitality';
  caption: string;
  src?: string;
  alt: string;
  aspect: 'tall' | 'wide' | 'square';
  studioMode?: 'suite-blueprint' | 'lounge-placeholder';
}

export interface WhyChoosePillar {
  index: string;
  title: string;
  description: string;
  highlight: string;
  iconName: 'shield' | 'scan' | 'compass' | 'feather' | 'sparkles' | 'message';
}

export interface TestimonialSlot {
  id: string;
  statusLabel: string;
  patientNamePlaceholder: string;
  treatmentTag: string;
  reviewPlaceholder: string;
  ratingNote: string;
  isPlaceholder: true;
}

export const CLINIC_INFO = {
  name: 'HAYA DENTAL CLINIC',
  mapsListingName: "Haya's Dental Care",
  shortName: 'HAYA',
  tagline: 'Your Smile. Our Art.',
  footerStatement: 'Creating confident smiles through modern dentistry.',
  addressPlaceholder: 'Shop No. 102, Basement D, Awami Plaza, Main Adyala Road (Opposite Gulshan Abad)',
  cityPlaceholder: 'National Housing Scheme Sector 2, Rawalpindi, Punjab, Pakistan',
  phonePlaceholder: '+92 303 5452839',
  phoneHref: 'tel:+923035452839',
  whatsappNumberPlaceholder: '923035452839',
  emailPlaceholder: '[Email Address — To Be Confirmed]',
  googleMapsUrl: 'https://maps.app.goo.gl/mi2Hv8QpqTfofXtS9',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=33.53446,73.0525955&z=17&output=embed',
  coordinates: {
    latitude: 33.53446,
    longitude: 73.0525955,
  },
  openingHours: [
    { days: 'Mon – Thu', hours: '10:00 AM – 02:00 PM · 04:00 PM – 09:00 PM' },
    { days: 'Friday', hours: '10:00 AM – 01:00 PM · 04:00 PM – 09:00 PM' },
    { days: 'Saturday', hours: '10:00 AM – 02:00 PM · 04:00 PM – 09:00 PM' },
    { days: 'Sunday', hours: '05:00 PM – 09:00 PM' },
  ],
  socials: [
    { label: 'Google Maps', href: 'https://maps.app.goo.gl/mi2Hv8QpqTfofXtS9', note: 'View clinic location on Google Maps' },
    { label: 'Instagram', href: '#contact', note: 'Link pending clinic URL' },
    { label: 'LinkedIn', href: '#contact', note: 'Link pending clinic URL' },
  ],
} as const;

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'cosmetic-dentistry',
    slug: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    category: 'Aesthetic',
    tagline: 'Architectural facial-smile harmony tailored to your natural proportions.',
    shortDescription:
      'Bespoke aesthetic treatments designed around lip dynamics, tooth proportions, and lifelike enamel translucency.',
    detailedOverview:
      'Every cosmetic consultation begins with high-resolution digital photography and facial proportion mapping so enhancements honor your individuality rather than following a one-size-fits-all template.',
    comfortProtocol: 'Minimally invasive preparation with gentle isolation and calm sensory suite lighting.',
    idealFor: ['Enamel contour refinement', 'Asymmetry correction', 'Natural shade elevation'],
    visualVariant: 'ceramic',
    accentNumber: '01',
  },
  {
    id: 'teeth-whitening',
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    category: 'Aesthetic',
    tagline: 'Controlled clinical brightening with enamel-desensitizing care.',
    shortDescription:
      'Clinically supervised whitening protocols engineered to lift deep discoloration while respecting enamel integrity.',
    detailedOverview:
      'Unlike abrasive over-the-counter kits, clinical whitening pairs pH-balanced brightening gels with gum barrier protection and post-treatment mineral soothing.',
    comfortProtocol: 'Sensitivity-buffered formulation and tailored exposure pacing.',
    idealFor: ['Coffee & tea staining', 'Event preparation', 'Safe multi-shade brightening'],
    visualVariant: 'radiance',
    accentNumber: '02',
  },
  {
    id: 'dental-implants',
    slug: 'dental-implants',
    title: 'Dental Implants',
    category: 'Restorative',
    tagline: 'Precision-guided root replacement crafted for enduring function.',
    shortDescription:
      '3D-planned titanium and ceramic implant restorations engineered to integrate seamlessly with surrounding bone and custom crowns.',
    detailedOverview:
      'Digital CBCT imaging allows virtual surgical planning prior to placement, supporting accurate angulation, tissue preservation, and lifelike ceramic crown emergence.',
    comfortProtocol: 'Guided minimally invasive protocols with clear step-by-step aftercare.',
    idealFor: ['Single missing tooth', 'Multi-tooth restoration', 'Implant-supported bridges'],
    visualVariant: 'implant',
    accentNumber: '03',
  },
  {
    id: 'root-canal-treatment',
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    category: 'Restorative',
    tagline: 'Calm, magnified endodontic therapy focused on saving your natural tooth.',
    shortDescription:
      'Gentle microscopic root canal care designed to relieve discomfort, disinfect internal canals, and preserve natural tooth structure.',
    detailedOverview:
      'Modern rotary instrumentation and magnified illumination transform endodontic care into a quiet, predictable procedure focused on preserving your original dentition.',
    comfortProtocol: 'Thorough local anesthesia, rubber-dam isolation, and unhurried pacing.',
    idealFor: ['Deep decay relief', 'Cracked tooth preservation', 'Inflamed nerve care'],
    visualVariant: 'endodontic',
    accentNumber: '04',
  },
  {
    id: 'orthodontics-braces',
    slug: 'orthodontics-braces',
    title: 'Orthodontics & Braces',
    category: 'Orthodontics',
    tagline: 'Balanced bite alignment and arch symmetry across every stage of life.',
    shortDescription:
      'Comprehensive orthodontic care utilizing refined ceramic and low-profile bracket systems for predictable tooth movement.',
    detailedOverview:
      'Beyond straighter front teeth, orthodontic treatment calibrates jaw harmony, occlusal balance, and long-term periodontal stability.',
    comfortProtocol: 'Low-friction bracket mechanics and gentle progressive force adjustments.',
    idealFor: ['Complex bite alignment', 'Crowding & spacing', 'Adolescent & adult orthodontics'],
    visualVariant: 'orthodontic',
    accentNumber: '05',
  },
  {
    id: 'clear-aligners',
    slug: 'clear-aligners',
    title: 'Clear Aligners',
    category: 'Orthodontics',
    tagline: 'Discreet, digitally mapped tooth alignment tailored to your lifestyle.',
    shortDescription:
      'Virtually invisible removable aligner trays planned via 3D intraoral scanning—eliminating traditional messy impressions.',
    detailedOverview:
      'Digital movement staging lets you preview planned alignment trajectories step by step before wearing your first custom-trimmed aligner tray.',
    comfortProtocol: 'Smooth scalloped edges, removable for dining and effortless hygiene.',
    idealFor: ['Discreet adult alignment', 'Mild to moderate crowding', 'Relapse correction'],
    visualVariant: 'aligner',
    accentNumber: '06',
  },
  {
    id: 'dental-veneers',
    slug: 'dental-veneers',
    title: 'Dental Veneers',
    category: 'Aesthetic',
    tagline: 'Ultra-thin hand-layered porcelain artistry with natural light reflection.',
    shortDescription:
      'Custom-crafted ceramic veneers engineered for balanced translucency, micro-texture, and enduring stain resistance.',
    detailedOverview:
      'Working closely with master ceramists, each veneer is sculpted to mimic natural enamel opalescence and subtle surface characteristics.',
    comfortProtocol: 'Conservative tooth-preserving preparation with trial smile mockups.',
    idealFor: ['Chipped or worn edges', 'Persistent intrinsic discoloration', 'Gap & shape harmony'],
    visualVariant: 'veneer',
    accentNumber: '07',
  },
  {
    id: 'teeth-cleaning-scaling',
    slug: 'teeth-cleaning-scaling',
    title: 'Teeth Cleaning & Scaling',
    category: 'Preventive',
    tagline: 'Spa-gentle ultrasonic hygiene and biofilm care for lasting gum vitality.',
    shortDescription:
      'Precision ultrasonic scaling, warm air-polishing, and periodontal screening to keep gums calm and enamel luminous.',
    detailedOverview:
      'Preventive maintenance preserves both natural dentition and aesthetic restorations through gentle biofilm removal and personalized home-care coaching.',
    comfortProtocol: 'Warm water ultrasonic tips and gentle air-flow polishing.',
    idealFor: ['Routine six-month care', 'Gum wellness maintenance', 'Implant & veneer upkeep'],
    visualVariant: 'hygiene',
    accentNumber: '08',
  },
  {
    id: 'pediatric-dentistry',
    slug: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    category: 'Pediatric',
    tagline: 'Warm, confidence-building dental visits crafted for young smiles.',
    shortDescription:
      'Gentle preventive checkups, protective sealants, and positive sensory guidance so children grow up fearless at the dentist.',
    detailedOverview:
      'Early positive experiences shape lifelong oral health habits. Our unhurried tell-show-do approach helps children feel curious, respected, and safe.',
    comfortProtocol: 'Child-paced introductions, quiet instruments, and parent-welcoming suites.',
    idealFor: ['First dental visits', 'Preventive fissure sealants', 'Growing arch monitoring'],
    visualVariant: 'pediatric',
    accentNumber: '09',
  },
  {
    id: 'smile-makeovers',
    slug: 'smile-makeovers',
    title: 'Smile Makeovers',
    category: 'Aesthetic',
    tagline: 'Comprehensive multi-disciplinary transformation designed from first scan to final gleam.',
    shortDescription:
      'Coordinated aesthetic and restorative rehabilitation combining digital smile design, aligners, whitening, and custom ceramics.',
    detailedOverview:
      'Rather than isolated procedures, a smile makeover sequences gum health, alignment, shade harmony, and structural strength into one cohesive clinical blueprint.',
    comfortProtocol: 'Phased roadmap with transparent previews, timelines, and clear guidance.',
    idealFor: ['Full aesthetic renewal', 'Worn or imbalanced bites', 'Coordinated multi-step care'],
    visualVariant: 'makeover',
    accentNumber: '10',
  },
];

export const DENTIST_PLACEHOLDERS: DentistPlaceholderProfile[] = [
  {
    id: 'specialist-slot-1',
    slotLabel: 'Placeholder Profile 01',
    namePlaceholder: '[Lead Cosmetic Dentist — Name Pending]',
    qualificationPlaceholder: '[Dental Degree & Board Credentials — To Be Supplied]',
    specialization: 'Cosmetic Dentistry & Ceramic Smile Design',
    experiencePlaceholder: '[Years of Clinical Experience — Pending Verification]',
    portraitSrc: '/images/doctor-placeholder-1.jpg',
    portraitAlt: 'Editorial placeholder studio portrait for Lead Cosmetic Dentist at Haya Dental Clinic',
    bioPlaceholder:
      'Reserved for verified clinical biography, university credentials, aesthetic fellowships, and spoken languages once supplied by Haya Dental Clinic.',
    isPlaceholder: true,
  },
  {
    id: 'specialist-slot-2',
    slotLabel: 'Placeholder Profile 02',
    namePlaceholder: '[Implant & Orthodontic Specialist — Name Pending]',
    qualificationPlaceholder: '[Specialist Qualifications — To Be Supplied]',
    specialization: '3D Implantology & Digital Orthodontics',
    experiencePlaceholder: '[Years of Clinical Experience — Pending Verification]',
    portraitSrc: '/images/doctor-placeholder-2.jpg',
    portraitAlt: 'Editorial placeholder studio portrait for Implant and Orthodontic Specialist at Haya Dental Clinic',
    bioPlaceholder:
      'Reserved for verified surgical training, clear aligner certifications, academic affiliations, and patient philosophy prior to clinic launch.',
    isPlaceholder: true,
  },
  {
    id: 'specialist-slot-3',
    slotLabel: 'Placeholder Profile 03',
    namePlaceholder: '[Restorative & Pediatric Dentist — Name Pending]',
    qualificationPlaceholder: '[Dental Degree & Pediatric Training — To Be Supplied]',
    specialization: 'Preventive, Endodontic & Pediatric Care',
    experiencePlaceholder: '[Years of Clinical Experience — Pending Verification]',
    portraitSrc: '/images/doctor-placeholder-3.jpg',
    portraitAlt: 'Editorial placeholder studio portrait for Restorative and Pediatric Dentist at Haya Dental Clinic',
    bioPlaceholder:
      'Reserved for verified clinician profile, comfort-focused pediatric credentials, and restorative expertise approved by the clinic.',
    isPlaceholder: true,
  },
];

export const CLINIC_GALLERY: GalleryItem[] = [
  {
    id: 'gallery-reception',
    title: 'Architectural Reception Sanctuary',
    category: 'Interiors',
    caption: 'Warm travertine stone, sculpted ivory plaster, and soft ambient light replace clinical waiting rooms with calm hospitality.',
    src: '/images/clinic-reception.jpg',
    alt: 'Luxury travertine and warm ivory reception lounge at Haya Dental Clinic',
    aspect: 'wide',
  },
  {
    id: 'gallery-artistry',
    title: 'Ceramic Smile Design & Precision Craft',
    category: 'Technology',
    caption: 'Hand-finished porcelain translucency paired with optical 3D scanning for lifelike restorative precision.',
    src: '/images/clinic-artistry.jpg',
    alt: 'Macro editorial view of pearlescent porcelain dental restorations and champagne gold instrument on stone',
    aspect: 'tall',
  },
  {
    id: 'gallery-suite',
    title: 'Private Digital Treatment Suite',
    category: 'Treatment Suites',
    caption: 'Interactive 3D architectural studio preview — ergonomic treatment suite layout ready for clinic photography upon opening.',
    alt: 'Interactive 3D architectural treatment suite studio visualization for Haya Dental Clinic',
    aspect: 'square',
    studioMode: 'suite-blueprint',
  },
  {
    id: 'gallery-lounge',
    title: 'Private Consultation Sanctuary',
    category: 'Hospitality',
    caption: 'Unhurried one-on-one treatment conversations in a serene consultation environment (slot prepared for clinic photography).',
    alt: 'Consultation sanctuary architectural visual placeholder for Haya Dental Clinic',
    aspect: 'wide',
    studioMode: 'lounge-placeholder',
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    index: '01',
    title: 'Experienced Dental Professionals',
    description:
      'Care led by dedicated clinicians across cosmetic, restorative, orthodontic, and preventive disciplines working collaboratively on every plan.',
    highlight: 'Multi-Disciplinary Care',
    iconName: 'shield',
  },
  {
    index: '02',
    title: 'Modern Dental Technology',
    description:
      '3D intraoral scanning, digital smile visualization, and high-precision imaging reduce guesswork and enhance comfort from day one.',
    highlight: 'Digital Diagnostics',
    iconName: 'scan',
  },
  {
    index: '03',
    title: 'Personalized Treatment Plans',
    description:
      'Every smile blueprint reflects your facial harmony, dental biology, timeline, and aesthetic preferences—never a standardized template.',
    highlight: 'Tailored Blueprints',
    iconName: 'compass',
  },
  {
    index: '04',
    title: 'Comfortable Patient Experience',
    description:
      'Calm sensory suites, unhurried appointment pacing, and gentle clinical techniques crafted to put even anxious visitors at ease.',
    highlight: 'Anxiety-Conscious Suites',
    iconName: 'feather',
  },
  {
    index: '05',
    title: 'Hygiene & Safety Standards',
    description:
      'Hospital-grade sterilization workflows, single-use disposables where applicable, and rigorous infection-control protocols at every step.',
    highlight: 'Clinical Sterilization',
    iconName: 'sparkles',
  },
  {
    index: '06',
    title: 'Transparent Treatment Guidance',
    description:
      'Clear explanations of clinical options, phased timelines, and itemized cost breakdowns before any procedure begins.',
    highlight: 'Zero-Surprise Clarity',
    iconName: 'message',
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'review-slot-1',
    statusLabel: 'Verified Review Slot 01 — Pending Clinic Supply',
    patientNamePlaceholder: '[Patient Name — Published With Written Consent]',
    treatmentTag: 'Smile Design & Cosmetic Care',
    reviewPlaceholder:
      'This carousel slot is intentionally reserved for an authentic, verified patient review supplied directly by Haya Dental Clinic with patient permission.',
    ratingNote: 'Verified clinic rating to be connected',
    isPlaceholder: true,
  },
  {
    id: 'review-slot-2',
    statusLabel: 'Verified Review Slot 02 — Pending Clinic Supply',
    patientNamePlaceholder: '[Patient Name — Published With Written Consent]',
    treatmentTag: 'Clear Aligners & Preventive Hygiene',
    reviewPlaceholder:
      'No fabricated patient quotes are displayed here. Connect your clinic’s verified Google Reviews feed or approved patient testimonials in src/data/clinic.ts.',
    ratingNote: 'Verified clinic rating to be connected',
    isPlaceholder: true,
  },
  {
    id: 'review-slot-3',
    statusLabel: 'Verified Review Slot 03 — Pending Clinic Supply',
    patientNamePlaceholder: '[Patient Name — Published With Written Consent]',
    treatmentTag: 'Restorative & Implant Consultation',
    reviewPlaceholder:
      'Designed with smooth sliding transitions and structured review attribution ready for verified clinic testimonials.',
    ratingNote: 'Verified clinic rating to be connected',
    isPlaceholder: true,
  },
];
