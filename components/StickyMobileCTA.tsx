"use client";

import { useState, useEffect } from "react";
import { CTAS, BUSINESS } from "@/lib/business-data";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden glass border-t border-gold-400/10 px-4 py-3 animate-fade-in"
      role="complementary"
      aria-label="Quick actions"
    >
      <div className="flex gap-3 max-w-lg mx-auto">
        <a
          href={CTAS.primary.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold flex-1 text-center justify-center text-sm !py-3"
          aria-label={CTAS.primary.ariaLabel}
        >
          ✂️ Book Now
        </a>
        <a
          href={CTAS.secondary.url}
          className="btn-outline flex-1 text-center justify-center text-sm !py-3"
          aria-label={CTAS.secondary.ariaLabel}
        >
          📞 Call
        </a>
        <a
          href={CTAS.directions.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline text-center justify-center text-sm !py-3 !px-4"
          aria-label={CTAS.directions.ariaLabel}
        >
          📍
        </a>
      </div>
    </div>
  );
}
