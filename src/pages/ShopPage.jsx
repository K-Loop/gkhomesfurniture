import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState('featured');

  const activeCategory = category || 'all';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortBy]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === activeCategory);

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8 sm:py-10 min-h-[70vh]"
    >
      {/* Page Header */}
      <div className="mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EADBC8] pb-5">
        <div>
          <p className="font-script-brand text-2xl text-[#D9A51F] leading-none mb-1">
            Factory Outlet Collection
          </p>
          <h1 className="font-heading-brand font-extrabold text-2xl sm:text-3xl text-[#062B52]">
            {activeCategoryObj ? activeCategoryObj.name : 'All Furniture'}
          </h1>
          <p className="text-sm text-[#062B52]/70 mt-1 max-w-2xl">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Explore our complete sample catalog of sofas, beds, mattresses, and dining furniture at factory-direct prices.'}
          </p>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-[#062B52]" />
          <label htmlFor="sort-select" className="text-xs font-semibold text-[#062B52]">
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-semibold bg-white border border-[#EADBC8] rounded-lg px-3 py-2 text-[#062B52] focus:outline-none focus:border-[#D9A51F]"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-7">
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#062B52] text-white'
              : 'bg-white border border-[#EADBC8] text-[#062B52] hover:bg-[#F6EBDD]'
          }`}
        >
          All Categories ({PRODUCTS.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => navigate(`/shop/${cat.slug}`)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              activeCategory === cat.slug
                ? 'bg-[#062B52] text-white'
                : 'bg-white border border-[#EADBC8] text-[#062B52] hover:bg-[#F6EBDD]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </motion.main>
  );
}
