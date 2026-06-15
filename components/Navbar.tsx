"use client";

import { useState, useEffect } from "react";
import { BUSINESS, CTAS } from "@/lib/business-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Team", href: "#team" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Hours", href: "#hours" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg shadow-black/30 py-2"
          : "bg-transparent py-4"
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo / Name */}
        <a
          href="#"
          className="flex items-center gap-3 group"
          aria-label={`${BUSINESS.name} — home`}
        >
          <span className="text-3xl" role="img" aria-hidden="true">
            💈
          </span>
          <div>
            <span className="text-gradient-gold font-heading text-xl font-bold tracking-tight">
              {BUSINESS.name}
            </span>
            <span className="hidden sm:block text-xs text-gold-400/60 tracking-widest uppercase">
              {BUSINESS.address.city}, {BUSINESS.address.state}
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-cream-300 hover:text-gold-400 transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CTAS.primary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-sm !py-2.5 !px-6"
            aria-label={CTAS.primary.ariaLabel}
          >
            {CTAS.primary.text}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-cream-200 hover:text-gold-400 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden glass mt-2 mx-4 rounded-2xl p-6 animate-fade-in">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-cream-200 hover:text-gold-400 transition-colors font-medium text-lg"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href={CTAS.primary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-center justify-center"
              >
                {CTAS.primary.text}
              </a>
              <a
                href={CTAS.secondary.url}
                className="btn-outline text-center justify-center"
              >
                📞 {CTAS.secondary.text}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
