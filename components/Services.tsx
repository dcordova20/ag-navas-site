import { SERVICES, CTAS } from "@/lib/business-data";
import Image from "next/image";

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      data-seo-label="Services Section"
    >
      {/* Section header */}
      <div className="text-center mb-16">
        <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
          What We Offer
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
          Our <span className="text-gradient-gold">Services</span>
        </h2>
        <p className="text-cream-300/70 max-w-xl mx-auto">
          From classic cuts to luxury hot towel shaves — every visit is a
          premium grooming experience.
        </p>
        <div className="section-divider mt-8" />
      </div>

      {/* Service cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service, i) => (
          <div
            key={service.id}
            className="group glass-light rounded-2xl overflow-hidden hover:border-gold-400/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-gold-400/10"
            style={{
              animationDelay: `${i * 0.15}s`,
            }}
          >
            {/* Image */}
            {service.image ? (
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={`${service.name} service at Nava's Barber Shop Corona CA`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
              </div>
            ) : (
              <div className="h-48 bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
                <span className="text-6xl opacity-30">{service.icon}</span>
              </div>
            )}

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{service.icon}</span>
                <h3 className="text-xl font-bold font-heading text-cream-50">
                  {service.name}
                </h3>
              </div>
              <p className="text-cream-300/70 text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              {service.price && (
                <p className="text-gold-400 font-semibold">{service.price}</p>
              )}
              {!service.price && (
                <p className="text-cream-400/40 text-xs italic">
                  Contact for pricing
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <a
          href={CTAS.primary.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          aria-label={CTAS.primary.ariaLabel}
        >
          ✂️ {CTAS.primary.text}
        </a>
      </div>
    </section>
  );
}
