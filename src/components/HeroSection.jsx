import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, ChevronLeft, ChevronRight, ArrowRightCircle } from 'lucide-react';
import { HERO_SLIDES, BUSINESS_INFO } from '../data/products';

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Hero Showcase"
      className="relative w-full bg-[#FDF8F1] overflow-hidden border-b border-[#EEDEC9]"
    >
      <div className="relative max-w-[1440px] mx-auto min-h-[430px] lg:h-[460px] xl:h-[500px] flex flex-col lg:flex-row items-stretch">
        {/* RIGHT SIDE / BACKGROUND PHOTOGRAPH (on desktop, sits on right 60% with soft cream blend on left) */}
        <div className="relative order-1 lg:order-2 w-full lg:w-[62%] lg:ml-auto h-[250px] sm:h-[320px] lg:h-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.imageAlt}
              initial={{ opacity: 0.4, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="gsap-hero-image w-full h-full object-cover object-center"
            />
          </AnimatePresence>

          {/* Soft cream left fade so text side merges seamlessly into the photograph */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-44 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #FDF8F1 0%, rgba(253,248,241,0.85) 35%, rgba(253,248,241,0) 100%)',
            }}
          />
        </div>

        {/* LEFT SIDE CONTENT */}
        <div className="relative order-2 lg:order-1 lg:absolute lg:inset-y-0 lg:left-0 z-10 w-full lg:w-[46%] flex items-center px-5 sm:px-10 lg:pl-14 xl:pl-20 py-7 lg:py-8 bg-[#FDF8F1] lg:bg-transparent">
          <motion.div
            key={currentSlide.id + '-text'}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="w-full max-w-[500px] mx-auto lg:mx-0 text-center lg:text-center"
          >
            {/* Decorative Script Heading */}
            <p className="font-script-brand text-[30px] sm:text-[36px] xl:text-[42px] text-[#D9A51F] leading-none mb-1 drop-shadow-[0_1px_1px_rgba(6,43,82,0.12)]">
              {currentSlide.decorativeHeading}
            </p>

            {/* Main Heading */}
            <h1 className="font-heading-brand font-extrabold text-[28px] sm:text-[36px] xl:text-[42px] text-[#062B52] tracking-tight leading-[1.12] mb-2">
              {currentSlide.mainHeading}
            </h1>

            {/* Subtitle with flanking gold rules */}
            <div className="flex items-center justify-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-10 sm:w-14 bg-[#D9A51F]" />
              <span className="font-heading-brand font-bold text-sm sm:text-base text-[#062B52]">
                {currentSlide.subtitle}
              </span>
              <span className="h-[1.5px] w-10 sm:w-14 bg-[#D9A51F]" />
            </div>

            {/* Navy Promo Pill */}
            <div className="inline-block bg-[#062B52] text-white px-4 py-2 rounded-lg shadow-sm mb-3.5 max-w-full">
              <p className="text-[11.5px] sm:text-[13px] font-semibold leading-snug">
                {currentSlide.promoText}
              </p>
            </div>

            {/* Location & Business Hours */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-[13px] font-semibold text-[#062B52] mb-5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#062B52]" />
                {BUSINESS_INFO.location}
              </span>
              <span className="text-[#D9A51F] font-bold">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#062B52]" />
                {BUSINESS_INFO.hours}
              </span>
            </div>

            {/* Gold CTA Button */}
            <div className="flex justify-center">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to={currentSlide.ctaLink}
                  className="inline-flex items-center gap-2 bg-[#E5AD24] hover:bg-[#D9A51F] text-[#041E3A] font-heading-brand font-bold text-sm sm:text-[15px] px-6 py-2.5 rounded-full shadow-[0_4px_14px_rgba(217,165,31,0.38)] transition-colors"
                >
                  <span>Shop Now</span>
                  <ArrowRightCircle className="w-4 h-4 stroke-[2.2]" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Left & Right Carousel Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous hero slide"
          className="hidden sm:flex absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#062B52] shadow-md items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next hero slide"
          className="hidden sm:flex absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#062B52] shadow-md items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Carousel Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'w-6 bg-[#062B52]'
                  : 'w-2.5 bg-white/90 border border-[#062B52]/30 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
