import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, CheckCircle2 } from 'lucide-react';
import AboutSection from '../components/AboutSection';
import BenefitsSection from '../components/BenefitsSection';
import { BUSINESS_INFO } from '../data/products';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="py-6"
    >
      <AboutSection />
      <BenefitsSection />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8">
        <div className="rounded-2xl bg-[#062B52] text-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="font-script-brand text-2xl text-[#F2C75C] mb-1">
              Visit Our Outlet
            </p>
            <h2 className="font-heading-brand font-extrabold text-2xl sm:text-3xl mb-3">
              GK Homes Furniture — Factory Outlet, Raichur
            </h2>
            <p className="text-sm text-white/80 leading-relaxed mb-5">
              Experience our sofas, beds, mattresses, and dining sets in person without paying unnecessary showroom markups.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F2C75C]" />
                <span>{BUSINESS_INFO.location}, {BUSINESS_INFO.city}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F2C75C]" />
                <span>{BUSINESS_INFO.hours} (Daily)</span>
              </p>
            </div>
          </div>

          <div className="bg-[#041E3A] border border-[#D9A51F]/40 rounded-xl p-6 space-y-3">
            <h3 className="font-heading-brand font-bold text-base text-[#F2C75C]">
              Our Factory Outlet Promise
            </h3>
            {['Direct Factory Pricing', 'Transparent Material Guidance', 'Custom Sizes & Upholstery Options', 'Pan India Delivery Support'].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#F2C75C] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.main>
  );
}
