import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sofa, BedDouble, Layers, Armchair, ArrowRight } from 'lucide-react';

const ICON_MAP = {
  Sofa,
  BedDouble,
  Layers,
  Armchair,
};

export default function CategoryCard({ category }) {
  const Icon = ICON_MAP[category.iconName] || Sofa;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="gsap-category-card"
    >
      <Link
        to={`/shop/${category.slug}`}
        className="group block rounded-xl overflow-hidden bg-[#F6EBDD] border border-[#EADBC8] shadow-[0_3px_12px_rgba(6,43,82,0.06)] hover:shadow-[0_10px_24px_rgba(6,43,82,0.12)] transition-shadow"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#FFF9F1]">
          <img
            src={category.image}
            alt={category.alt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="px-3 py-2.5 bg-[#FAF0E6] flex items-center justify-center gap-2 text-[#062B52]">
          <Icon className="w-4 h-4 text-[#062B52] shrink-0" />
          <span className="font-heading-brand font-bold text-sm tracking-tight">
            {category.name}
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-[#062B52] transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </Link>
    </motion.div>
  );
}
