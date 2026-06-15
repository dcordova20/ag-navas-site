import { BUSINESS, CTAS } from "@/lib/business-data";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-white/5"
      data-seo-label="Footer NAP"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">💈</span>
              <span className="text-gradient-gold font-heading text-xl font-bold">
                {BUSINESS.name}
              </span>
            </div>
            <p className="text-cream-300/60 text-sm leading-relaxed">
              {BUSINESS.shortDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-cream-50 mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Services", href: "#services" },
                { label: "Our Barbers", href: "#team" },
                { label: "Gallery", href: "#gallery" },
                { label: "Reviews", href: "#reviews" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream-300/50 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-cream-50 mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={CTAS.secondary.url}
                className="flex items-center gap-2 text-cream-300/60 hover:text-gold-400 transition-colors"
              >
                <span>📞</span> {BUSINESS.phone}
              </a>
              <a
                href={CTAS.directions.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-cream-300/60 hover:text-gold-400 transition-colors"
              >
                <span className="mt-0.5">📍</span> {BUSINESS.address.full}
              </a>
              {BUSINESS.yelp && (
                <a
                  href={BUSINESS.yelp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream-300/60 hover:text-gold-400 transition-colors"
                >
                  <span>⭐</span> Yelp
                </a>
              )}
            </div>
          </div>

          {/* Hours Summary */}
          <div>
            <h4 className="font-heading font-bold text-cream-50 mb-4 text-sm uppercase tracking-wider">
              Hours
            </h4>
            <div className="space-y-1 text-sm text-cream-300/60">
              <p>Mon–Fri: 9 AM – 6 PM</p>
              <p>Saturday: 9 AM – 5 PM</p>
              <p>Sunday: 9 AM – 2:30 PM</p>
            </div>
            <a
              href={CTAS.primary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 btn-gold text-xs !py-2 !px-4"
            >
              Book Now
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cream-400/30 text-xs">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-cream-400/20 text-xs">
            Website mockup — designed to demonstrate a modern online presence.
          </p>
        </div>
      </div>
    </footer>
  );
}
