import { BUSINESS, CTAS, REVIEW_STATS } from "@/lib/business-data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-seo-label="H1 + Primary CTA"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
        role="img"
        aria-label="Interior of Nava's Barber Shop in Corona California"
      >
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-900/70 to-dark-900" />
        {/* Gold accent gradient at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-dark-900 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-20">
        {/* Trust badge */}
        <div
          className="inline-flex items-center gap-2 glass-light rounded-full px-5 py-2 mb-8 animate-fade-in"
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          <span className="text-gold-400 text-sm font-semibold">
            ⭐ {REVIEW_STATS.rating} Stars
          </span>
          <span className="text-cream-400/50">•</span>
          <span className="text-cream-300 text-sm">
            {REVIEW_STATS.reviewCount} Reviews on {REVIEW_STATS.platform}
          </span>
        </div>

        {/* H1 */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight mb-6 animate-fade-in-up"
          data-editable="true"
          data-field="hero-headline"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          <span className="text-cream-50">Corona&apos;s Premier</span>
          <br />
          <span className="text-gradient-gold">Barber Experience</span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-lg sm:text-xl text-cream-300/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
          data-editable="true"
          data-field="hero-subheadline"
          style={{ animationDelay: "0.5s", opacity: 0 }}
        >
          {BUSINESS.description}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up"
          style={{ animationDelay: "0.7s", opacity: 0 }}
        >
          <a
            href={CTAS.primary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-lg animate-pulse-gold"
            aria-label={CTAS.primary.ariaLabel}
            id="hero-cta-primary"
          >
            ✂️ {CTAS.primary.text}
          </a>
          <a
            href={CTAS.secondary.url}
            className="btn-outline text-lg"
            aria-label={CTAS.secondary.ariaLabel}
            id="hero-cta-call"
          >
            📞 {BUSINESS.phone}
          </a>
        </div>

        {/* Quick info bar */}
        <div
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto animate-fade-in"
          style={{ animationDelay: "1s", opacity: 0 }}
        >
          <div className="glass-light rounded-xl p-4 text-center">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-wider">
              Location
            </p>
            <p className="text-cream-200 text-sm mt-1">
              {BUSINESS.address.city}, {BUSINESS.address.state}
            </p>
          </div>
          <div className="glass-light rounded-xl p-4 text-center">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-wider">
              Mon–Fri
            </p>
            <p className="text-cream-200 text-sm mt-1">9:00 AM – 6:00 PM</p>
          </div>
          <div className="glass-light rounded-xl p-4 text-center">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-wider">
              Walk-ins & Appointments
            </p>
            <p className="text-cream-200 text-sm mt-1">Book on Booksy</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-gold-400/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
