import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 min-h-[70vh]"
    >
      <div className="mb-7 border-b border-[#EADBC8] pb-4 flex items-center justify-between">
        <div>
          <p className="font-script-brand text-2xl text-[#D9A51F] leading-none mb-1">
            Saved Favorites
          </p>
          <h1 className="font-heading-brand font-extrabold text-2xl sm:text-3xl text-[#062B52]">
            Your Wishlist ({savedProducts.length})
          </h1>
        </div>
        <Link
          to="/shop"
          className="text-xs font-bold text-[#062B52] hover:text-[#D9A51F] underline"
        >
          Browse All Furniture
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#EADBC8] p-12 text-center">
          <Heart className="w-12 h-12 text-[#062B52]/20 mx-auto mb-3" />
          <h2 className="font-heading-brand font-bold text-lg text-[#062B52] mb-1">
            No saved items yet
          </h2>
          <p className="text-xs text-[#062B52]/65 mb-5">
            Tap the heart icon on any sofa, bed, mattress, or dining set to save it here.
          </p>
          <Link
            to="/shop"
            className="inline-block px-6 py-2.5 rounded-full bg-[#E5AD24] text-[#041E3A] font-heading-brand font-bold text-xs"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </motion.main>
  );
}
