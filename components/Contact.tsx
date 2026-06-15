"use client";

import { useState } from "react";
import { BUSINESS, CTAS } from "@/lib/business-data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    preferredDate: "",
    preferredBarber: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // DEMO ONLY — no real form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      data-seo-label="Contact / Appointment Form"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/30 to-dark-900" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-cream-50 mb-4">
            Request an <span className="text-gradient-gold">Appointment</span>
          </h2>
          <p className="text-cream-300/70 max-w-xl mx-auto">
            Fill out the form below or book instantly through Booksy. We&apos;ll
            get back to you as soon as possible.
          </p>
          <div className="section-divider mt-8" />
        </div>

        {/* Quick actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href={CTAS.primary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-center justify-center"
          >
            ✂️ Book Instantly on Booksy
          </a>
          <a
            href={CTAS.secondary.url}
            className="btn-outline text-center justify-center"
          >
            📞 {BUSINESS.phone}
          </a>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-8"
          id="appointment-form"
        >
          {submitted ? (
            <div className="text-center py-12 animate-fade-in">
              <span className="text-5xl block mb-4">✅</span>
              <h3 className="text-2xl font-heading font-bold text-cream-50 mb-2">
                Demo Request Captured!
              </h3>
              <p className="text-cream-300/70">
                This is a demo — in the live site, this form would send you an
                email or text notification.
              </p>
              <p className="text-gold-400 text-sm mt-4">
                For fastest booking, use the Booksy link above.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-cream-200 text-sm font-medium mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    className="form-input"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-cream-200 text-sm font-medium mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    required
                    className="form-input"
                    placeholder="(951) 555-0123"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-cream-200 text-sm font-medium mb-2"
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    className="form-input"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                  >
                    <option value="">Select a service</option>
                    <option value="haircut">Men&apos;s Haircut</option>
                    <option value="hot-towel-shave">Hot Towel Shave</option>
                    <option value="beard-trim">Beard Trim</option>
                    <option value="head-shave">Head Shave</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-date"
                    className="block text-cream-200 text-sm font-medium mb-2"
                  >
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="contact-date"
                    className="form-input"
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredDate: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-barber"
                  className="block text-cream-200 text-sm font-medium mb-2"
                >
                  Preferred Barber (Optional)
                </label>
                <select
                  id="contact-barber"
                  className="form-input"
                  value={formData.preferredBarber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      preferredBarber: e.target.value,
                    })
                  }
                >
                  <option value="">No preference</option>
                  <option value="nicolai">Nicolai</option>
                  <option value="misael">Misael Reyes</option>
                  <option value="manny">MannyMañax</option>
                  <option value="cindy">Cindylouuthebarber</option>
                  <option value="isra">Isra</option>
                  <option value="carlos">Carlos</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-cream-200 text-sm font-medium mb-2"
                >
                  Message (Optional)
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  className="form-input resize-none"
                  placeholder="Anything we should know?"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="btn-gold w-full justify-center text-lg">
                Request Appointment
              </button>

              <p className="text-cream-400/30 text-xs text-center">
                This is a demo form — no data is sent. For fastest booking, use
                the Booksy link.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
