import { BUSINESS, CTAS } from "@/lib/business-data";

export default function Hours() {
  // Get current day for highlighting
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const today = days[new Date().getDay()];

  return (
    <section
      id="hours"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      data-seo-label="Hours + Location + Map"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/30 to-dark-900" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Visit Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
            Hours & <span className="text-gradient-gold">Location</span>
          </h2>
          <div className="section-divider mt-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hours + Address */}
          <div className="glass rounded-2xl p-8">
            <h3 className="font-heading font-bold text-xl text-cream-50 mb-6 flex items-center gap-2">
              🕐 Business Hours
            </h3>

            <div className="space-y-3">
              {BUSINESS.hours.map((h) => (
                <div
                  key={h.day}
                  className={`flex justify-between items-center py-2 px-4 rounded-lg transition-colors ${
                    h.day === today
                      ? "bg-gold-400/10 border border-gold-400/20"
                      : "hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`font-medium ${
                      h.day === today ? "text-gold-400" : "text-cream-200"
                    }`}
                  >
                    {h.day}
                    {h.day === today && (
                      <span className="ml-2 text-xs text-gold-400/70">
                        (Today)
                      </span>
                    )}
                  </span>
                  <span className="text-cream-300/70">
                    {h.open} – {h.close}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-cream-400/30 text-xs mt-4 italic">
              Hours may vary on holidays — call to confirm.
            </p>

            {/* Address + CTAs */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-xl mt-0.5">📍</span>
                <div>
                  <p
                    className="text-cream-100 font-medium"
                    data-seo-label="NAP Address"
                  >
                    {BUSINESS.address.full}
                  </p>
                  <a
                    href={CTAS.directions.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-400 text-sm hover:text-gold-300 transition-colors mt-1 inline-block"
                    aria-label={CTAS.directions.ariaLabel}
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl">📞</span>
                <a
                  href={CTAS.secondary.url}
                  className="text-cream-100 font-medium hover:text-gold-400 transition-colors"
                  data-seo-label="NAP Phone"
                  aria-label={CTAS.secondary.ariaLabel}
                >
                  {BUSINESS.phone}
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={CTAS.primary.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold text-sm text-center justify-center"
                >
                  ✂️ {CTAS.primary.text}
                </a>
                <a
                  href={CTAS.secondary.url}
                  className="btn-outline text-sm text-center justify-center"
                >
                  📞 Call Now
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="glass rounded-2xl overflow-hidden">
            <iframe
              src={BUSINESS.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "450px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map showing location of ${BUSINESS.name} in ${BUSINESS.address.city} ${BUSINESS.address.state}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
