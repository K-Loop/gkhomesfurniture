import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PROMO_ASSETS } from '../data/products';

const HIGHLIGHTS = [
  'Factory Outlet',
  'Affordable Prices',
  'Quality Furniture',
  'Customer Satisfaction',
];

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-gk-heading"
      className="gsap-reveal-section max-w-[1380px] mx-auto px-4 sm:px-6 py-10"
    >
      <div className="rounded-2xl bg-white border border-[#EADBC8] shadow-[0_6px_24px_rgba(6,43,82,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Left Image */}
        <div className="h-[260px] sm:h-[340px] lg:h-full w-full overflow-hidden bg-[#F6EBDD]">
          <img
            src={PROMO_ASSETS.aboutShowroom}
            alt="GK Homes Furniture curated living room showroom collection"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Copy */}
        <div className="p-6 sm:p-10 lg:p-12">
          <p className="font-script-brand text-2xl sm:text-3xl text-[#D9A51F] mb-1">
            About GK Homes Furniture
          </p>
          <h2
            id="about-gk-heading"
            className="font-heading-brand font-extrabold text-2xl sm:text-3xl text-[#062B52] leading-tight mb-4"
          >
            Comfort, Quality &amp; Style for Every Home
          </h2>
          <p className="text-sm sm:text-base text-[#062B52]/80 leading-relaxed mb-6">
            At GK Homes Furniture, we bring you quality furniture at factory prices. Discover sofas, beds, mattresses and more without unnecessary showroom markups.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-7">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 bg-[#FFF9F1] border border-[#EADBC8] rounded-lg px-3.5 py-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D9A51F] shrink-0" />
                <span className="font-heading-brand font-bold text-xs sm:text-sm text-[#062B52]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 bg-[#062B52] hover:bg-[#041E3A] text-white font-heading-brand font-semibold text-sm px-6 py-2.5 rounded-full transition-colors"
          >
            <span>Learn More About Us</span>
            <ArrowRight className="w-4 h-4 text-[#F2C75C]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
