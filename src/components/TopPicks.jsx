import React from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import PromotionalBanner from './PromotionalBanner';

export default function TopPicks() {
  const topPicks = PRODUCTS.filter((p) => p.isTopPick).slice(0, 4);

  return (
    <section
      aria-labelledby="top-picks-heading"
      className="gsap-top-picks max-w-[1380px] mx-auto px-4 sm:px-6 py-5"
    >
      <div className="flex items-center justify-center gap-4 mb-4">
        <span className="h-[1px] flex-1 max-w-[200px] bg-[#D9A51F]/50" />
        <h2
          id="top-picks-heading"
          className="font-heading-brand font-extrabold text-xl sm:text-[22px] text-[#062B52] text-center"
        >
          Our Top Picks
        </h2>
        <span className="h-[1px] flex-1 max-w-[200px] bg-[#D9A51F]/50" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
        {topPicks.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        <PromotionalBanner />
      </div>
    </section>
  );
}
