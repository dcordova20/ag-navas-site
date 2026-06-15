// ============================================================
// NAVA'S BARBER SHOP — OWNER-EDITABLE BUSINESS DATA
// ============================================================
// To update your website, edit the values below.
// After making changes, save the file and redeploy.
// ============================================================

export const BUSINESS = {
  name: "Nava's Barber Shop",
  tagline: "Corona's Premier Barber Experience",
  description:
    "Where precision meets style. Nava's Barber Shop delivers expert men's haircuts, hot towel shaves, and grooming services in a welcoming, old-school atmosphere — right here in Corona, CA.",
  shortDescription:
    "Expert men's haircuts, hot towel shaves & beard trims in Corona, CA.",

  // ---- Contact ----
  phone: "(951) 520-9408",
  phoneRaw: "9515209408",
  email: "", // [TO CONFIRM] — add email when available
  address: {
    street: "1510 W 6th St #103",
    city: "Corona",
    state: "CA",
    zip: "92882",
    full: "1510 W 6th St #103, Corona, CA 92882",
  },
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3315.5!2d-117.58!3d33.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDUyJzE1LjAiTiAxMTfCsDM0JzQ4LjAiVw!5e0!3m2!1sen!2sus!4v1",
  directionsUrl:
    "https://www.google.com/maps/dir//1510+W+6th+St+%23103,+Corona,+CA+92882",

  // ---- Links ----
  website: "", // No existing website
  yelp: "https://www.yelp.com/biz/navas-barber-shop-corona",
  booksy: "https://booksy.com/en-us/dl/show-business/591879", // [TO CONFIRM exact URL]
  fresha: "", // [TO CONFIRM]
  facebook: "", // [TO CONFIRM — not found in search]
  instagram: "", // [TO CONFIRM — not found in search]
  googleBusinessProfile: "", // [TO CONFIRM]

  // ---- Hours ----
  // Source: Waze listing. Birdeye shows M-F only. CONFIRM WITH OWNER.
  hours: [
    { day: "Monday", open: "9:00 AM", close: "6:00 PM" },
    { day: "Tuesday", open: "9:00 AM", close: "6:00 PM" },
    { day: "Wednesday", open: "9:00 AM", close: "6:00 PM" },
    { day: "Thursday", open: "9:00 AM", close: "6:00 PM" },
    { day: "Friday", open: "9:00 AM", close: "6:00 PM" },
    { day: "Saturday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Sunday", open: "9:00 AM", close: "2:30 PM" },
  ],
  specialHours: "", // [CONFIRM HOURS] — add holiday hours here

  // ---- Branding ----
  primaryColor: "#d4a843", // Warm gold/amber
  secondaryColor: "#1a1a2e", // Deep charcoal navy
  accentColor: "#c9a227", // Rich gold
  bgDark: "#0f0f1a", // Near-black
  bgLight: "#f5f0e8", // Warm cream
  fontHeading: "Poppins",
  fontBody: "Inter",
} as const;

// ---- Services ----
export const SERVICES = [
  {
    id: "haircut",
    name: "Men's Haircut",
    description:
      "Precision cuts tailored to your style — from classic fades to modern textured looks.",
    price: "", // [CONFIRM PRICING]
    duration: "", // [CONFIRM DURATION]
    icon: "✂️",
    image: "/services-bg.png",
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    description:
      "A luxurious straight-razor shave with hot towels, warm lather, and a smooth finish.",
    price: "", // [CONFIRM PRICING]
    duration: "", // [CONFIRM DURATION]
    icon: "🪒",
    image: "/hot-towel.png",
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    description:
      "Shape, line, and detail your beard for a clean, well-groomed look.",
    price: "", // [CONFIRM PRICING]
    duration: "", // [CONFIRM DURATION]
    icon: "🧔",
    image: "",
  },
  {
    id: "head-shave",
    name: "Head Shave",
    description:
      "A smooth, clean head shave with hot towels and precision razor work.",
    price: "", // [CONFIRM PRICING]
    duration: "", // [CONFIRM DURATION]
    icon: "💈",
    image: "",
  },
];

// ---- Team ----
// Source: Booksy barber profiles. Names only — no invented bios.
export const TEAM = [
  {
    name: "Nicolai",
    title: "Barber",
    image: "", // [ADD TEAM PHOTO]
    bookingUrl: "", // [ADD INDIVIDUAL BOOKING LINK]
  },
  {
    name: "Misael Reyes",
    title: "Barber",
    image: "", // [ADD TEAM PHOTO]
    bookingUrl: "",
  },
  {
    name: "MannyMañax",
    title: "Barber",
    image: "", // [ADD TEAM PHOTO]
    bookingUrl: "",
  },
  {
    name: "Cindylouuthebarber",
    title: "Barber",
    image: "", // [ADD TEAM PHOTO]
    bookingUrl: "",
  },
  {
    name: "Isra",
    title: "Barber",
    image: "", // [ADD TEAM PHOTO]
    bookingUrl: "",
  },
  {
    name: "Carlos",
    title: "Barber",
    image: "", // [ADD TEAM PHOTO]
    bookingUrl: "",
  },
];

// ---- Reviews / Testimonial Themes ----
// These are THEMES from real review patterns — not invented reviews.
// Source: Booksy 5.0★ rating with 200+ reviews
export const REVIEW_THEMES = [
  {
    theme: "Great attention to detail and precision cuts",
    source: "Booksy Reviews",
    stars: 5,
  },
  {
    theme: "Friendly, welcoming atmosphere",
    source: "Booksy Reviews",
    stars: 5,
  },
  {
    theme: "Skilled barbers who listen to what you want",
    source: "Booksy Reviews",
    stars: 5,
  },
  {
    theme: "Clean, professional shop",
    source: "Booksy Reviews",
    stars: 5,
  },
];

export const REVIEW_STATS = {
  platform: "Booksy",
  rating: 5.0,
  reviewCount: "200+", // Approximate — do not inflate
  url: "https://booksy.com", // [TO CONFIRM exact reviews URL]
};

// ---- FAQs ----
export const FAQS = [
  {
    question: "Do I need an appointment?",
    answer:
      "We recommend booking through Booksy to secure your preferred time and barber. Walk-ins may be available depending on the day.",
  },
  {
    question: "Where are you located?",
    answer:
      "We're at 1510 W 6th St #103, Corona, CA 92882 — easy to find with plenty of nearby parking.",
  },
  {
    question: "What are your hours?",
    answer:
      "Monday–Friday 9 AM to 6 PM, Saturday 9 AM to 5 PM, Sunday 9 AM to 2:30 PM. Hours may vary on holidays — call ahead to confirm.",
  },
  {
    question: "What services do you offer?",
    answer:
      "Men's haircuts, hot towel shaves, head shaves, and beard trims. Ask your barber about combo services.",
  },
  {
    question: "How do I book a specific barber?",
    answer:
      "Use our Booksy link to view each barber's schedule and book directly with your preferred stylist.",
  },
  {
    question: "Do you offer kids' haircuts?",
    answer:
      "Please call us at (951) 520-9408 to ask about availability for children's cuts.",
  },
];

// ---- Why Choose Us ----
export const TRUST_POINTS = [
  {
    title: "5-Star Rated",
    description: "200+ five-star reviews from real customers on Booksy.",
    icon: "⭐",
  },
  {
    title: "Skilled Team",
    description:
      "6+ experienced barbers — each with their own style and specialty.",
    icon: "💈",
  },
  {
    title: "Book Online",
    description:
      "Reserve your chair and barber in advance — no more waiting around.",
    icon: "📱",
  },
  {
    title: "Classic Experience",
    description:
      "Hot towel shaves, precision fades, and genuine barbershop atmosphere.",
    icon: "🪒",
  },
];

// ---- Gallery Placeholders ----
export const GALLERY = [
  { src: "/hero-bg.png", alt: "Nava's Barber Shop interior in Corona CA", caption: "Our Shop" },
  { src: "/services-bg.png", alt: "Precision haircut at Nava's Barber Shop", caption: "Precision Cuts" },
  { src: "/hot-towel.png", alt: "Hot towel shave service at Nava's Barber Shop Corona", caption: "Hot Towel Shave" },
  // [ADD MORE REAL PHOTOS] — Replace these mockup placeholders with actual business photos
];

// ---- Schema / SEO ----
export const SEO = {
  title: "Nava's Barber Shop | Men's Haircuts & Shaves in Corona, CA",
  description:
    "Nava's Barber Shop in Corona, CA — precision men's haircuts, hot towel shaves, beard trims & head shaves. 5-star rated. Book your appointment today. (951) 520-9408.",
  h1: "Nava's Barber Shop — Expert Men's Haircuts in Corona, CA",
  keywords: [
    "barber shop Corona CA",
    "men's haircuts Corona",
    "hot towel shave Corona",
    "beard trim Corona CA",
    "best barber Corona",
    "barber near me Corona",
    "Nava's Barber Shop",
    "head shave Corona CA",
  ],
  ogImage: "/hero-bg.png",
};

// ---- CTA Configuration ----
export const CTAS = {
  primary: {
    text: "Book Your Cut",
    url: "https://booksy.com/en-us/dl/show-business/591879", // [TO CONFIRM]
    ariaLabel: "Book an appointment at Nava's Barber Shop on Booksy",
  },
  secondary: {
    text: "Call Now",
    url: "tel:9515209408",
    ariaLabel: "Call Nava's Barber Shop at (951) 520-9408",
  },
  directions: {
    text: "Get Directions",
    url: "https://www.google.com/maps/dir//1510+W+6th+St+%23103,+Corona,+CA+92882",
    ariaLabel: "Get directions to Nava's Barber Shop in Corona CA",
  },
};
