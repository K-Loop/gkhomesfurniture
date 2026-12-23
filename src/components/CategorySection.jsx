import React from 'react';
import { CATEGORIES } from '../data/products';
import CategoryCard from './CategoryCard';
import WhyChooseUs from './WhyChooseUs';

export default function CategorySection() {
  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="gsap-category-section max-w-[1380px] mx-auto px-4 sm:px-6 pt-7 pb-5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 9 cols: Heading + 4 Category Cards */}
        <div className="lg:col-span-9 flex flex-col justify-between">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-[1px] flex-1 max-w-[180px] bg-[#D9A51F]/50" />
            <h2
              id="shop-by-category-heading"
              className="font-heading-brand font-extrabold text-xl sm:text-[22px] text-[#062B52] text-center"
            >
              Shop by Category
            </h2>
            <span className="h-[1px] flex-1 max-w-[180px] bg-[#D9A51F]/50" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>

        {/* Right 3 cols: Why Choose GK Homes Furniture? */}
        <div className="lg:col-span-3">
          <WhyChooseUs />
        </div>
      </div>
    </section>
  );
}
