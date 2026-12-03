export const CLINIC = {
  name: "Demo Dental Care",
  shortName: "Demo Dental Care",
  city: "Sample City",
  area: "Demo Sector",
  fullName: "Demo Dental Care, Sample City",
  tagline: "Sample placeholder dental clinic template for modern patient care.",
  description:
    "Demo Dental Care is a placeholder dental studio template showcasing preventive, restorative, and cosmetic dental treatments with dummy data and sample clinic information.",
  address: "100 Demo Street, Sample Area, Sample City — 000001",
  hours: "Mon–Sun · 9:00 AM – 9:00 PM",
  phone: "8384067060",
  whatsapp: "8384067060",
  email: "mayankkansal.dev@gmail.com",
  emergency: "8384067060",
};

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/treatments", label: "Treatments" },
  { to: "/doctors", label: "Doctors" },
  { to: "/clinics", label: "Clinic" },
  { to: "/gallery", label: "Smile Gallery" },
  { to: "/testimonials", label: "Stories" },
  { to: "/offer", label: "Offers" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: 1000, suffix: "+", label: "Sample Patients" },
  { value: 10, suffix: "+", label: "Demo Years" },
  { value: 12, suffix: "+", label: "Sample Treatments" },
  { value: 100, suffix: "%", label: "Hygiene Focus" },
];

export const TREATMENTS = [
  {
    slug: "dental-implants",
    name: "Dental Implants",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for permanent, natural-looking tooth replacements.",
    icon: "Sparkles",
  },
  {
    slug: "root-canal",
    name: "Root Canal Treatment",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for comfortable, single-sitting root canal therapy.",
    icon: "Activity",
  },
  {
    slug: "braces",
    name: "Braces",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for metal and ceramic orthodontic braces.",
    icon: "AlignJustify",
  },
  {
    slug: "aligners",
    name: "Invisible Aligners",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for clear, removable orthodontic aligner trays.",
    icon: "Smile",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for in-clinic cosmetic teeth brightening.",
    icon: "Sun",
  },
  {
    slug: "smile-makeover",
    name: "Smile Makeover",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for custom cosmetic smile design and restorations.",
    icon: "Wand2",
  },
  {
    slug: "crowns",
    name: "Crowns & Veneers",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for ceramic crowns and aesthetic dental veneers.",
    icon: "Crown",
  },
  {
    slug: "kids-dentistry",
    name: "Kids Dentistry",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for gentle pediatric dental check-ups.",
    icon: "Baby",
  },
  {
    slug: "gum-treatment",
    name: "Gum Treatment",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for periodontal care and gum health support.",
    icon: "Heart",
  },
  {
    slug: "oral-surgery",
    name: "Wisdom Tooth & Extractions",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for gentle surgical and routine extractions.",
    icon: "Scissors",
  },
  {
    slug: "scaling",
    name: "Cleaning & Scaling",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for ultrasonic scaling and tooth polishing.",
    icon: "Droplets",
  },
  {
    slug: "emergency",
    name: "Emergency Dentistry",
    beforeTreatment: "/placeholders/before-smile.svg",
    afterTreatment: "/placeholders/after-smile.svg",
    blurb: "Sample description for urgent toothache and dental injury care.",
    icon: "Siren",
  },
] as const;

export const WHY_US = [
  {
    title: "Modern Equipment",
    text: "Sample highlight describing digital imaging and modern diagnostic tools.",
    icon: "Cpu",
  },
  {
    title: "Pain-Free Approach",
    text: "Sample highlight describing gentle numbing and comfort-focused care.",
    icon: "ShieldCheck",
  },
  {
    title: "Experienced Specialists",
    text: "Sample highlight describing a team of general and specialist dentists.",
    icon: "GraduationCap",
  },
  {
    title: "Strict Sterilisation",
    text: "Sample highlight describing autoclave sterilisation and clean protocols.",
    icon: "Sparkles",
  },
  {
    title: "Transparent Pricing",
    text: "Sample highlight describing clear treatment estimates upfront.",
    icon: "Wallet",
  },
  {
    title: "Same-Day Appointments",
    text: "Sample highlight describing flexible daily scheduling and WhatsApp booking.",
    icon: "CalendarClock",
  },
];

export const DOCTORS = [
  {
    slug: "sample-doctor-one",
    name: "Dr. Sample One",
    image: "/placeholders/doctor-avatar.svg",
    specialty: "Cosmetic & Implant Dentist",
    qualification: "BDS, MDS (Sample Specialization)",
    experience: 10,
    languages: ["English", "Hindi"],
    city: "Sample City",
  },
  {
    slug: "sample-doctor-two",
    name: "Dr. Sample Two",
    image: "/placeholders/doctor-avatar.svg",
    specialty: "Endodontist (Root Canal)",
    qualification: "BDS, MDS (Sample Specialization)",
    experience: 12,
    languages: ["English", "Hindi"],
    city: "Sample City",
  },
  {
    slug: "sample-doctor-three",
    name: "Dr. Sample Three",
    image: "/placeholders/doctor-avatar.svg",
    specialty: "Orthodontist & Aligners",
    qualification: "BDS, MDS (Sample Specialization)",
    experience: 8,
    languages: ["English", "Hindi"],
    city: "Sample City",
  },
  {
    slug: "sample-doctor-four",
    name: "Dr. Sample Four",
    image: "/placeholders/doctor-avatar.svg",
    specialty: "Oral & Maxillofacial Surgeon",
    qualification: "BDS, MDS (Sample Specialization)",
    experience: 14,
    languages: ["English", "Hindi"],
    city: "Sample City",
  },
];

export const CLINICS = [
  {
    slug: "sample-clinic-1",
    city: "Sample City",
    area: "Demo Sector",
    address: "100 Demo Street, Sample Area, Sample City — 000001",
    phone: "8384067060",
    hours: "9:00 AM – 9:00 PM",
  },
];

export const TESTIMONIALS = [
  {
    name: "Patient A.",
    city: "Sample City",
    rating: 5,
    text: "Sample testimonial text: clear treatment explanation, comfortable check-up, and smooth booking via WhatsApp.",
  },
  {
    name: "Patient B.",
    city: "Sample City",
    rating: 5,
    text: "Sample testimonial text: gentle root canal procedure with minimal discomfort and friendly clinic staff.",
  },
  {
    name: "Patient C.",
    city: "Sample City",
    rating: 5,
    text: "Sample testimonial text: clean environment, punctual appointment slot, and helpful pediatric guidance.",
  },
  {
    name: "Patient D.",
    city: "Sample City",
    rating: 5,
    text: "Sample testimonial text: transparent pricing estimate and attentive follow-up care after treatment.",
  },
  {
    name: "Patient E.",
    city: "Sample City",
    rating: 5,
    text: "Sample testimonial text: quick scaling and polishing session with thorough oral hygiene tips.",
  },
  {
    name: "Patient F.",
    city: "Sample City",
    rating: 5,
    text: "Sample testimonial text: smooth extraction experience and easy communication on phone and WhatsApp.",
  },
];

export const OFFERS = [
  {
    title: "Sample Check-Up Plan",
    price: "₹299",
    original: "₹999",
    desc: "Placeholder offer description for an initial dental examination and consultation.",
    tag: "Sample",
  },
  {
    title: "Sample Cleaning Package",
    price: "₹999",
    original: "₹1,800",
    desc: "Placeholder offer description for ultrasonic scaling and polishing.",
    tag: "Demo",
  },
  {
    title: "Sample Whitening Plan",
    price: "₹4,999",
    original: "₹9,999",
    desc: "Placeholder offer description for an in-clinic whitening consultation.",
    tag: "Limited",
  },
  {
    title: "Sample Aligner Offer",
    price: "₹15,000 off",
    original: "On full plan",
    desc: "Placeholder offer description for digital scan and orthodontic aligner package.",
    tag: "Orthodontics",
  },
  {
    title: "Sample Family Plan",
    price: "₹4,999/yr",
    original: "₹12,000",
    desc: "Placeholder offer description for annual routine check-ups for up to 4 members.",
    tag: "Value",
  },
  {
    title: "Sample Senior Plan",
    price: "20% off",
    original: "Routine care",
    desc: "Placeholder offer description for priority senior citizen dental care.",
    tag: "Care",
  },
];

export const FAQS = [
  {
    q: "What happens during a first dental consultation?",
    a: "This sample answer explains that a first visit typically includes an oral exam, imaging if needed, and a clear treatment plan before any procedure starts.",
  },
  {
    q: "Are routine procedures uncomfortable?",
    a: "This sample answer explains that topical numbing and gentle local anaesthesia protocols help keep dental procedures comfortable.",
  },
  {
    q: "What are the demo clinic's opening hours?",
    a: "Demo Dental Care is listed with sample hours from Monday to Sunday, 9:00 AM to 9:00 PM.",
  },
  {
    q: "How are hygiene and sterilisation handled?",
    a: "This sample answer explains that reusable tools are cleaned, pouched, and autoclaved between patients, while single-use items are disposed of after one visit.",
  },
  {
    q: "Are flexible payment options supported?",
    a: "This sample answer explains that written treatment estimates and instalment options can be discussed before treatment.",
  },
  {
    q: "How can I book or reschedule an appointment?",
    a: "Use the Book Appointment form to send your request directly on WhatsApp, or call 8384067060.",
  },
];

export const BLOGS = [
  {
    slug: "5-signs-you-need-rct",
    title: "5 signs you might need a root canal",
    image: "/placeholders/blog-cover.svg",
    excerpt: "Sample summary: how to recognise tooth sensitivity and when to schedule a dental check-up.",
    category: "Dental Tips",
    read: "4 min",
  },
  {
    slug: "aligners-vs-braces",
    title: "Aligners vs braces — comparing common options",
    image: "/placeholders/blog-cover.svg",
    excerpt: "Sample summary: comparing comfort, maintenance, and daily lifestyle fit.",
    category: "Orthodontics",
    read: "6 min",
  },
  {
    slug: "kids-first-dentist-visit",
    title: "Preparing for a child's first dental visit",
    image: "/placeholders/blog-cover.svg",
    excerpt: "Sample summary: simple tips for making early pediatric visits calm and positive.",
    category: "Kids Dentistry",
    read: "5 min",
  },
  {
    slug: "implants-explained",
    title: "Understanding dental implants",
    image: "/placeholders/blog-cover.svg",
    excerpt: "Sample summary: an overview of tooth replacement options and aftercare.",
    category: "Implants",
    read: "7 min",
  },
  {
    slug: "veneers-vs-whitening",
    title: "Veneers vs whitening — key differences",
    image: "/placeholders/blog-cover.svg",
    excerpt: "Sample summary: how cosmetic dental options differ in goals and upkeep.",
    category: "Cosmetic Dentistry",
    read: "5 min",
  },
  {
    slug: "gum-bleeding-causes",
    title: "Common causes of sensitive or bleeding gums",
    image: "/placeholders/blog-cover.svg",
    excerpt: "Sample summary: everyday oral hygiene habits and when to see a dentist.",
    category: "Dental Tips",
    read: "4 min",
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Dental Tips",
  "Kids Dentistry",
  "Cosmetic Dentistry",
  "Implants",
  "Orthodontics",
];

export const TIMELINE = [
  {
    year: "20XX",
    title: "Sample Milestone One",
    text: "Placeholder milestone describing the founding of the demo dental clinic template.",
  },
  {
    year: "20XX",
    title: "Sample Milestone Two",
    text: "Placeholder milestone describing expanded general and specialist dental services.",
  },
  {
    year: "20XX",
    title: "Sample Milestone Three",
    text: "Placeholder milestone describing digital scheduling and WhatsApp appointment care.",
  },
  {
    year: "20XX",
    title: "Sample Milestone Four",
    text: "Placeholder milestone describing ongoing preventive care for sample patients.",
  },
];
