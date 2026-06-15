"use client";

/*
 * ============================================================
 * DEMO OVERLAY — Interactive Sales Presentation Features
 * ============================================================
 * This component provides 4 toggleable demo features:
 * 1. Before vs After sidebar
 * 2. Local SEO highlight overlay
 * 3. Inline editing simulator
 * 4. Form action demos
 *
 * TO REMOVE AFTER DEMO:
 * - Delete this file (components/DemoOverlay.tsx)
 * - Remove the <DemoOverlay /> import and tag from app/page.tsx
 * - Remove demo-related CSS classes from globals.css (demo-panel, demo-fab, seo-highlight, editing-active)
 * ============================================================
 */

import { useState, useEffect, useCallback } from "react";

// ---- Before vs After Data ----
const COMPARISONS = [
  {
    area: "Website Presence",
    before: "No website — business only exists on Yelp, Booksy, and directory listings",
    after: "Professional mobile-first website with booking, hours, services, reviews, and contact info all in one place",
    metric: "Estimated: 0 → 1 dedicated web presence",
  },
  {
    area: "Mobile Experience",
    before: "Visitors must navigate third-party platforms (Yelp, Booksy) to find basic info",
    after: "Clean mobile-first layout with sticky CTAs — info accessible in seconds",
    metric: "Target: Mobile usability score 95+",
  },
  {
    area: "Phone Number Visibility",
    before: "Phone number buried in directory listings, requires multiple taps",
    after: "Click-to-call button in hero, navbar, sticky bar, hours section, and footer",
    metric: "Estimated: 5+ tap-to-call touchpoints vs. 0",
  },
  {
    area: "Online Booking",
    before: "Booksy link not prominently featured — potential customers may not find it",
    after: "Book Now CTA repeated in hero, nav, services, hours, contact, and sticky bar",
    metric: "Estimated: 8+ booking entry points vs. 1",
  },
  {
    area: "Service Information",
    before: "Services listed only on Booksy/Fresha — not SEO-friendly, not branded",
    after: "Dedicated services section with descriptions, images, and CTAs on owned domain",
    metric: "Improvement: Branded service pages with local SEO value",
  },
  {
    area: "Team Visibility",
    before: "Individual barbers only discoverable through Booksy search",
    after: "Full team showcase with names, photos, and individual booking links",
    metric: "Improvement: All 6 barbers prominently featured",
  },
  {
    area: "Trust & Social Proof",
    before: "Reviews scattered across Yelp and Booksy — no central trust section",
    after: "Consolidated 5-star reputation section, why-choose-us, and review themes",
    metric: "Estimated: 200+ reviews showcased centrally",
  },
  {
    area: "Local SEO",
    before: "No owned website for Google to index — reliant on third-party SEO",
    after: "Title tags, meta descriptions, LocalBusiness schema, NAP consistency, FAQ schema, H1/H2 structure, alt text",
    metric: "Target: Local search visibility improvement",
  },
  {
    area: "Page Load Speed",
    before: "Yelp/Booksy pages load third-party scripts, ads, and unrelated content",
    after: "Lightweight Next.js site with optimized images and minimal JavaScript",
    metric: "Target: Lighthouse Performance 90+",
  },
  {
    area: "Hours & Directions",
    before: "Hours vary across directories (Waze vs Birdeye conflict) — confusing for customers",
    after: "Single source of truth with today's hours highlighted, embedded map, and Get Directions CTA",
    metric: "Improvement: Consistent hours + 1-tap directions",
  },
];

// ---- SEO Elements ----
const SEO_ELEMENTS = [
  { label: "H1 Tag", selector: "#hero h1", description: "Primary heading with target keywords: 'Corona's Premier Barber Experience'" },
  { label: "NAP - Address", selector: "[data-seo-label='NAP Address']", description: "Consistent Name/Address/Phone for local SEO" },
  { label: "NAP - Phone", selector: "[data-seo-label='NAP Phone']", description: "Click-to-call phone number" },
  { label: "Services Section", selector: "#services", description: "Service keywords: men's haircuts, hot towel shaves, beard trims, head shaves" },
  { label: "Reviews / Social Proof", selector: "#reviews", description: "Star ratings and review count for trust signals" },
  { label: "FAQ Schema", selector: "#faq", description: "FAQ content eligible for rich snippets in Google" },
  { label: "Hours + Map", selector: "#hours", description: "LocalBusiness schema hours and Google Maps embed" },
  { label: "Footer NAP", selector: "#footer", description: "Repeated NAP in footer for consistency" },
];

export default function DemoOverlay() {
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [seoHighlightActive, setSeoHighlightActive] = useState(false);
  const [editingActive, setEditingActive] = useState(false);
  const [fabExpanded, setFabExpanded] = useState(false);

  // ---- SEO Highlight Toggle ----
  const toggleSeoHighlight = useCallback(() => {
    const next = !seoHighlightActive;
    setSeoHighlightActive(next);

    document.querySelectorAll("[data-seo-label]").forEach((el) => {
      if (next) {
        el.classList.add("seo-highlight");
      } else {
        el.classList.remove("seo-highlight");
      }
    });
  }, [seoHighlightActive]);

  // ---- Inline Editing Toggle ----
  const toggleEditing = useCallback(() => {
    const next = !editingActive;
    setEditingActive(next);

    document.querySelectorAll("[data-editable]").forEach((el) => {
      if (next) {
        el.classList.add("editing-active");
        (el as HTMLElement).contentEditable = "true";
      } else {
        el.classList.remove("editing-active");
        (el as HTMLElement).contentEditable = "false";
      }
    });
  }, [editingActive]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.querySelectorAll("[data-seo-label]").forEach((el) =>
        el.classList.remove("seo-highlight")
      );
      document.querySelectorAll("[data-editable]").forEach((el) => {
        el.classList.remove("editing-active");
        (el as HTMLElement).contentEditable = "false";
      });
    };
  }, []);

  const openPanel = (panel: string) => {
    setActivePanel(activePanel === panel ? null : panel);
    setFabExpanded(false);
  };

  return (
    <>
      {/* ---- Floating Action Buttons ---- */}
      <div className="demo-fab">
        {/* Expand/collapse toggle */}
        <button
          onClick={() => setFabExpanded(!fabExpanded)}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 text-dark-900 shadow-lg shadow-gold-400/30 flex items-center justify-center text-xl hover:scale-110 transition-transform font-bold"
          aria-label="Toggle demo controls"
          title="Sales Demo Controls"
        >
          {fabExpanded ? "✕" : "🎯"}
        </button>

        {/* Action buttons */}
        {fabExpanded && (
          <div className="flex flex-col gap-2 animate-fade-in">
            <button
              onClick={() => openPanel("beforeAfter")}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg ${
                activePanel === "beforeAfter"
                  ? "bg-gold-400 text-dark-900"
                  : "glass text-cream-200 hover:text-gold-400"
              }`}
              aria-label="Toggle before vs after comparison"
            >
              📊 Before vs After
            </button>

            <button
              onClick={toggleSeoHighlight}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg ${
                seoHighlightActive
                  ? "bg-gold-400 text-dark-900"
                  : "glass text-cream-200 hover:text-gold-400"
              }`}
              aria-label="Toggle SEO highlight overlay"
            >
              🔍 SEO Highlights
            </button>

            <button
              onClick={toggleEditing}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg ${
                editingActive
                  ? "bg-gold-400 text-dark-900"
                  : "glass text-cream-200 hover:text-gold-400"
              }`}
              aria-label="Toggle inline editing simulator"
            >
              ✏️ Edit Mode
            </button>

            <button
              onClick={() => openPanel("seoDetails")}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg ${
                activePanel === "seoDetails"
                  ? "bg-gold-400 text-dark-900"
                  : "glass text-cream-200 hover:text-gold-400"
              }`}
              aria-label="View SEO element details"
            >
              📋 SEO Details
            </button>
          </div>
        )}
      </div>

      {/* ---- Before vs After Panel ---- */}
      <div
        className={`demo-panel ${activePanel === "beforeAfter" ? "open" : ""}`}
        role="dialog"
        aria-label="Before vs After comparison panel"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-heading font-bold text-cream-50">
              📊 Before vs After
            </h3>
            <button
              onClick={() => setActivePanel(null)}
              className="w-8 h-8 rounded-full glass-light flex items-center justify-center text-cream-300 hover:text-gold-400 transition-colors"
              aria-label="Close panel"
            >
              ✕
            </button>
          </div>

          <p className="text-cream-300/60 text-sm mb-6">
            How this redesign could improve the online presence of Nava&apos;s Barber Shop.
            All metrics are estimates or targets.
          </p>

          <div className="space-y-6">
            {COMPARISONS.map((item, i) => (
              <div
                key={i}
                className="glass-light rounded-xl p-4"
              >
                <h4 className="text-gold-400 font-heading font-bold text-sm mb-3">
                  {item.area}
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex gap-2">
                    <span className="text-red-400 text-xs font-bold mt-0.5 flex-shrink-0">
                      BEFORE
                    </span>
                    <p className="text-cream-300/60 text-xs leading-relaxed">
                      {item.before}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-green-400 text-xs font-bold mt-0.5 flex-shrink-0">
                      AFTER
                    </span>
                    <p className="text-cream-200 text-xs leading-relaxed">
                      {item.after}
                    </p>
                  </div>
                  <div className="mt-1 px-3 py-1.5 rounded-lg bg-gold-400/10 border border-gold-400/10">
                    <p className="text-gold-400 text-xs font-medium">
                      📈 {item.metric}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 glass-light rounded-xl border border-gold-400/10">
            <p className="text-cream-400/40 text-xs italic">
              All metrics are estimates, targets, or design goals — not guaranteed
              results. Actual performance depends on content, competition, and
              ongoing optimization.
            </p>
          </div>
        </div>
      </div>

      {/* ---- SEO Details Panel ---- */}
      <div
        className={`demo-panel ${activePanel === "seoDetails" ? "open" : ""}`}
        role="dialog"
        aria-label="SEO element details panel"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-heading font-bold text-cream-50">
              📋 Local SEO Elements
            </h3>
            <button
              onClick={() => setActivePanel(null)}
              className="w-8 h-8 rounded-full glass-light flex items-center justify-center text-cream-300 hover:text-gold-400 transition-colors"
              aria-label="Close panel"
            >
              ✕
            </button>
          </div>

          <p className="text-cream-300/60 text-sm mb-6">
            These elements are built into the site to support local search
            visibility. Click &ldquo;SEO Highlights&rdquo; to see them outlined on the page.
          </p>

          <div className="space-y-4">
            {SEO_ELEMENTS.map((el, i) => (
              <div
                key={i}
                className="glass-light rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-gold-400" />
                  <h4 className="text-cream-50 font-heading font-bold text-sm">
                    {el.label}
                  </h4>
                </div>
                <p className="text-cream-300/60 text-xs leading-relaxed">
                  {el.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            <h4 className="text-cream-50 font-heading font-bold text-sm">
              Additional SEO Features
            </h4>
            <ul className="space-y-2 text-cream-300/60 text-xs">
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                LocalBusiness JSON-LD schema in page head
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                OpeningHoursSpecification schema
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                FAQ page schema for rich snippet eligibility
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                Semantic HTML5 with proper heading hierarchy
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                Image alt text with local keywords
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                Mobile-first responsive design
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                Meta title and description optimized for local search
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400">✓</span>
                NAP consistency across all page sections
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ---- Edit Mode Indicator ---- */}
      {editingActive && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-6 py-3 animate-fade-in flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
          <p className="text-cream-200 text-sm font-medium">
            Edit Mode Active — click any highlighted text to edit it
          </p>
          <button
            onClick={toggleEditing}
            className="text-cream-400 hover:text-gold-400 transition-colors text-sm font-bold"
          >
            Exit
          </button>
        </div>
      )}

      {/* ---- Backdrop when panel is open ---- */}
      {activePanel && (
        <div
          className="fixed inset-0 z-[9998] bg-dark-950/50"
          onClick={() => setActivePanel(null)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
