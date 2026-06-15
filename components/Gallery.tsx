"use client";

import { useState } from "react";
import { GALLERY } from "@/lib/business-data";
import Image from "next/image";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      data-seo-label="Gallery"
    >
      <div className="text-center mb-16">
        <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
          See Our Work
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
          The <span className="text-gradient-gold">Gallery</span>
        </h2>
        <p className="text-cream-300/70 max-w-xl mx-auto">
          A look inside our shop and the quality you can expect with every
          visit.
        </p>
        <div className="section-divider mt-8" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {GALLERY.map((item, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            aria-label={`View ${item.caption}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-cream-50 font-heading font-bold text-sm">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Note about placeholder images */}
      <p className="text-center text-cream-400/30 text-xs mt-6 italic">
        📸 Mockup placeholder images — replace with real business photos for the
        final site.
      </p>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-dark-950/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-label="Image lightbox"
        >
          <div className="relative max-w-4xl w-full max-h-[85vh]">
            <Image
              src={GALLERY[lightbox].src}
              alt={GALLERY[lightbox].alt}
              width={1200}
              height={800}
              className="w-full h-auto rounded-2xl object-contain"
            />
            <p className="text-center text-cream-200 mt-4 font-heading">
              {GALLERY[lightbox].caption}
            </p>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-dark-800 border border-gold-400/20 text-cream-200 hover:text-gold-400 transition-colors flex items-center justify-center"
              aria-label="Close lightbox"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
