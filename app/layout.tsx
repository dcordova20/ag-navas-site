import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { BUSINESS, SEO, FAQS } from "@/lib/business-data";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: SEO.keywords.join(", "),
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    type: "website",
    locale: "en_US",
    images: [SEO.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "geo.region": "US-CA",
    "geo.placename": BUSINESS.address.city,
  },
};

// ---- LocalBusiness JSON-LD Schema ----
function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: BUSINESS.name,
    description: BUSINESS.shortDescription,
    url: typeof window !== "undefined" ? window.location.href : "",
    telephone: BUSINESS.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "33.8708",
      longitude: "-117.5800",
    },
    openingHoursSpecification: BUSINESS.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: convertTo24(h.open),
      closes: convertTo24(h.close),
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "200",
      bestRating: "5",
    },
    priceRange: "$$",
    image: "/hero-bg.png",
    sameAs: [BUSINESS.yelp, BUSINESS.booksy].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ---- FAQ Schema ----
function FAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Helper: convert "9:00 AM" → "09:00"
function convertTo24(timeStr: string): string {
  const [time, period] = timeStr.split(" ");
  const [hStr, mStr] = time.split(":");
  let h = parseInt(hStr);
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return `${h.toString().padStart(2, "0")}:${mStr}`;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <LocalBusinessSchema />
        <FAQSchema />

        {/* ---- GA4 Placeholder ---- */}
        {/* 
          Replace G-XXXXXXXXXX with the real GA4 Measurement ID.
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" />
          <script dangerouslySetInnerHTML={{ __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          ` }} />
        */}

        {/* ---- Meta Pixel Placeholder ---- */}
        {/*
          Replace XXXXXXXXXXXXXXX with the real Meta Pixel ID.
          <script dangerouslySetInnerHTML={{ __html: `
            !function(f,b,e,v,n,t,s){...}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'XXXXXXXXXXXXXXX');
            fbq('track', 'PageView');
          ` }} />
        */}
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
