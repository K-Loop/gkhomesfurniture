import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROMO_ASSETS } from '../data/products';

export default function PromotionalBanner() {
  return (
    <div className="gsap-promo-banner relative rounded-2xl bg-gradient-to-br from-[#062B52] via-[#052344] to-[#041E3A] text-white overflow-hidden p-5 flex flex-col justify-between shadow-[0_8px_24px_rgba(4,30,58,0.22)] min-h-[235px]">
      {/* Subtle gold arc accent */}
      <div
        aria-hidden="true"
        className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full border-2 border-[#D9A51F]/50 pointer-events-none"
      />

      <div className="relative z-10 max-w-[65%]">
        <h3 className="font-heading-brand font-extrabold text-[17px] sm:text-[18px] leading-snug mb-1">
          Premium Furniture
        </h3>
        <p className="font-heading-brand font-bold text-[15px] text-[#F2C75C] leading-snug mb-4">
          at Unbeatable Prices!
        </p>

        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 bg-[#E5AD24] hover:bg-[#D9A51F] text-[#041E3A] font-heading-brand font-bold text-xs px-4 py-2 rounded-full shadow transition-colors"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>

      {/* Armchair Visual on the right */}
      <div className="relative sm:absolute sm:right-2 sm:bottom-2 w-28 sm:w-32 h-28 sm:h-32 mt-3 sm:mt-0 self-end rounded-xl overflow-hidden border border-[#D9A51F]/40 shadow-lg">
        <img
          src={PROMO_ASSETS.armchair}
          alt="Premium navy blue armchair with warm lighting"
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
