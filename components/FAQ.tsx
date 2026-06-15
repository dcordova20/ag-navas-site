"use client";

import { useState } from "react";
import { FAQS } from "@/lib/business-data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
      data-seo-label="FAQ Schema"
    >
      <div className="text-center mb-16">
        <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
          Common Questions
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
          Frequently <span className="text-gradient-gold">Asked</span>
        </h2>
        <div className="section-divider mt-8" />
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <div
            key={i}
            className="glass-light rounded-2xl overflow-hidden transition-all duration-500"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-inset rounded-2xl"
              aria-expanded={openIndex === i}
              aria-controls={`faq-answer-${i}`}
              id={`faq-question-${i}`}
            >
              <h3 className="font-heading font-bold text-cream-50 pr-4 text-lg">
                {faq.question}
              </h3>
              <span
                className={`text-gold-400 text-2xl flex-shrink-0 transition-transform duration-300 ${
                  openIndex === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            <div
              id={`faq-answer-${i}`}
              role="region"
              aria-labelledby={`faq-question-${i}`}
              className={`overflow-hidden transition-all duration-500 ${
                openIndex === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <p className="px-6 pb-6 text-cream-300/70 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
