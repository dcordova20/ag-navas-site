import { TEAM, CTAS } from "@/lib/business-data";

export default function Team() {
  return (
    <section
      id="team"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      data-seo-label="Team / Barbers"
    >
      <div className="text-center mb-16">
        <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
          Meet the Crew
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
          Our <span className="text-gradient-gold">Barbers</span>
        </h2>
        <p className="text-cream-300/70 max-w-xl mx-auto">
          A team of skilled professionals — each with their own style and
          specialty. Book your favorite barber on Booksy.
        </p>
        <div className="section-divider mt-8" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {TEAM.map((member, i) => (
          <div
            key={i}
            className="group text-center"
          >
            {/* Avatar */}
            <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-gold-400/20 group-hover:border-gold-400/60 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-gold-400/20">
              {member.image ? (
                <img
                  src={member.image}
                  alt={`${member.name} barber at Nava's Barber Shop Corona CA`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center">
                  <span className="text-3xl text-gold-400/40">💈</span>
                </div>
              )}
            </div>

            <h3 className="font-heading font-bold text-cream-50 text-sm">
              {member.name}
            </h3>
            <p className="text-cream-400/50 text-xs mt-1">{member.title}</p>

            {member.bookingUrl ? (
              <a
                href={member.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-xs text-gold-400 hover:text-gold-300 font-semibold transition-colors"
              >
                Book →
              </a>
            ) : (
              <a
                href={CTAS.primary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-xs text-gold-400/60 hover:text-gold-400 font-semibold transition-colors"
              >
                Book on Booksy →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
