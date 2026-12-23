import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { InstagramIcon } from './SocialIcons';
import { INSTAGRAM_GALLERY, BUSINESS_INFO } from '../data/products';

export default function InstagramGallery() {
  return (
    <section
      aria-labelledby="instagram-gallery-heading"
      className="gsap-reveal-section max-w-[1380px] mx-auto px-4 sm:px-6 py-8 pb-12"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div>
          <p className="font-script-brand text-2xl text-[#D9A51F] leading-none mb-1">
            @_gk_homes_
          </p>
          <h2
            id="instagram-gallery-heading"
            className="font-heading-brand font-extrabold text-xl sm:text-2xl text-[#062B52]"
          >
            Discover Our Furniture Collection
          </h2>
        </div>

        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href={BUSINESS_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#062B52] hover:bg-[#041E3A] text-white font-heading-brand font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow transition-colors"
        >
          <InstagramIcon className="w-4 h-4 text-[#F2C75C]" />
          <span>Follow Us on Instagram</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </motion.a>
      </div>

      <div className="gsap-instagram-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {INSTAGRAM_GALLERY.map((item) => (
          <a
            key={item.id}
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gsap-gallery-item group relative aspect-square rounded-xl overflow-hidden bg-[#F6EBDD] border border-[#EADBC8] shadow-sm"
          >
            <img
              src={item.image}
              alt={item.caption}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041E3A]/85 via-[#041E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 flex flex-col justify-end">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F2C75C]">
                {item.category}
              </span>
              <p className="text-xs font-medium text-white line-clamp-2">
                {item.caption}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
