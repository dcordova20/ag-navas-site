import { TRUST_POINTS } from "@/lib/business-data";

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      data-seo-label="Why Choose Us / Trust"
    >
      <div className="text-center mb-16">
        <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
          Why Nava&apos;s
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
          Why Choose <span className="text-gradient-gold">Us</span>
        </h2>
        <div className="section-divider mt-8" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {TRUST_POINTS.map((point, i) => (
          <div
            key={i}
            className="text-center group"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl glass-light flex items-center justify-center text-4xl group-hover:border-gold-400/30 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-gold-400/10 group-hover:-translate-y-2">
              {point.icon}
            </div>
            <h3 className="font-heading font-bold text-xl text-cream-50 mb-2">
              {point.title}
            </h3>
            <p className="text-cream-300/60 text-sm leading-relaxed">
              {point.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
