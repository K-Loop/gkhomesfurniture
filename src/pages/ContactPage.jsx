import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from '../components/SocialIcons';
import { BUSINESS_INFO } from '../data/products';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', category: 'Sofas', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 min-h-[70vh]"
    >
      <div className="text-center mb-8">
        <p className="font-script-brand text-3xl text-[#D9A51F] mb-1">Get in Touch</p>
        <h1 className="font-heading-brand font-extrabold text-2xl sm:text-3xl text-[#062B52]">
          Visit or Contact GK Homes Furniture
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info Card */}
        <div className="lg:col-span-5 rounded-2xl bg-[#062B52] text-white p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="font-heading-brand font-extrabold text-xl text-[#F2C75C] mb-2">
              {BUSINESS_INFO.brandName}
            </h2>
            <p className="text-sm text-white/80 mb-6">
              {BUSINESS_INFO.subtitle} — Sofas, Beds, Mattresses &amp; More at factory-direct prices.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F2C75C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Outlet Address</p>
                  <p className="text-white/80">
                    {BUSINESS_INFO.location}, {BUSINESS_INFO.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#F2C75C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Business Hours</p>
                  <p className="text-white/80">{BUSINESS_INFO.hours} (Open All Days)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/15 space-y-3">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-full bg-[#E5AD24] hover:bg-[#D9A51F] text-[#041E3A] font-heading-brand font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-full bg-[#041E3A] hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#F2C75C]" />
                <span>Instagram</span>
              </a>
              <a
                href={BUSINESS_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-full bg-[#041E3A] hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <YoutubeIcon className="w-4 h-4 text-[#F2C75C]" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#EADBC8] p-7 sm:p-8 shadow-sm">
          <h2 className="font-heading-brand font-extrabold text-xl text-[#062B52] mb-1">
            Send a Product Inquiry
          </h2>
          <p className="text-xs text-[#062B52]/65 mb-6">
            Ask about custom dimensions, fabric shades, or Pan India delivery estimates.
          </p>

          {submitted ? (
            <div className="rounded-xl bg-[#FFF9F1] border border-[#D9A51F] p-6 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#D9A51F] mx-auto" />
              <p className="font-heading-brand font-bold text-base text-[#062B52]">
                Inquiry Drafted
              </p>
              <p className="text-xs text-[#062B52]/75 max-w-md mx-auto">
                Thank you, {form.name || 'valued guest'}. Please note this is a frontend preview — for immediate assistance, visit our Factory Outlet near Station Road, Raichur or message us on Instagram (@_gk_homes_).
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', phone: '', category: 'Sofas', message: '' });
                }}
                className="mt-2 px-4 py-2 rounded-full bg-[#062B52] text-white text-xs font-semibold cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#062B52] mb-1">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-[#EADBC8] bg-[#FFF9F1] px-3.5 py-2.5 text-sm text-[#062B52] focus:outline-none focus:border-[#D9A51F]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-bold text-[#062B52] mb-1">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91"
                    className="w-full rounded-lg border border-[#EADBC8] bg-[#FFF9F1] px-3.5 py-2.5 text-sm text-[#062B52] focus:outline-none focus:border-[#D9A51F]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-cat" className="block text-xs font-bold text-[#062B52] mb-1">
                  Interested Category
                </label>
                <select
                  id="contact-cat"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-lg border border-[#EADBC8] bg-[#FFF9F1] px-3.5 py-2.5 text-sm text-[#062B52] focus:outline-none focus:border-[#D9A51F]"
                >
                  <option value="Sofas">Sofas</option>
                  <option value="Beds">Beds</option>
                  <option value="Mattresses">Mattresses</option>
                  <option value="Furniture">Dining &amp; Furniture</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-bold text-[#062B52] mb-1">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows="4"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what furniture you are looking for..."
                  className="w-full rounded-lg border border-[#EADBC8] bg-[#FFF9F1] px-3.5 py-2.5 text-sm text-[#062B52] focus:outline-none focus:border-[#D9A51F]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#062B52] hover:bg-[#041E3A] text-white font-heading-brand font-bold text-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#F2C75C]" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </motion.main>
  );
}
