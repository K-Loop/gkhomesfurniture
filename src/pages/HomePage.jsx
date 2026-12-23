import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import TopPicks from '../components/TopPicks';
import BenefitsSection from '../components/BenefitsSection';
import AboutSection from '../components/AboutSection';
import Testimonials from '../components/Testimonials';
import InstagramGallery from '../components/InstagramGallery';
import { initHomepageScrollAnimations } from '../animations/gsapAnimations';

export default function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const cleanup = initHomepageScrollAnimations(pageRef);
    return cleanup;
  }, []);

  return (
    <motion.main
      ref={pageRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <CategorySection />
      <TopPicks />
      <BenefitsSection />
      <AboutSection />
      <Testimonials />
      <InstagramGallery />
    </motion.main>
  );
}
