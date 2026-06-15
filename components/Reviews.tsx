import { REVIEW_THEMES, REVIEW_STATS } from "@/lib/business-data";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "text-gold-400" : "text-dark-700"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      data-seo-label="Reviews / Social Proof"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/50 to-dark-900" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            What Clients Say
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
            5-Star <span className="text-gradient-gold">Reputation</span>
          </h2>
          <p className="text-cream-300/70 max-w-xl mx-auto">
            {REVIEW_STATS.reviewCount} reviews on {REVIEW_STATS.platform} with
            a perfect {REVIEW_STATS.rating}-star rating.
          </p>
          <div className="section-divider mt-8" />
        </div>

        {/* Rating highlight */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4 glass rounded-2xl px-8 py-6">
            <span className="text-5xl font-bold font-heading text-gradient-gold">
              {REVIEW_STATS.rating}
            </span>
            <div className="text-left">
              <StarRating count={5} />
              <p className="text-cream-300/60 text-sm mt-1">
                {REVIEW_STATS.reviewCount} reviews on{" "}
                {REVIEW_STATS.platform}
              </p>
            </div>
          </div>
        </div>

        {/* Review theme cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEW_THEMES.map((review, i) => (
            <div
              key={i}
              className="glass-light rounded-2xl p-6 hover:border-gold-400/20 transition-all duration-500"
            >
              <StarRating count={review.stars} />
              <p className="text-cream-100 font-medium mt-4 mb-3 leading-relaxed">
                &ldquo;{review.theme}&rdquo;
              </p>
              <p className="text-cream-400/40 text-xs">
                — Common theme from {review.source}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-cream-400/30 text-xs mt-8 italic">
          Review themes summarized from real {REVIEW_STATS.platform} reviews —
          not fabricated testimonials.
        </p>
      </div>
    </section>
  );
}
