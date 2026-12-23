import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="gsap-product-card group rounded-xl bg-white border border-[#EADBC8] overflow-hidden shadow-[0_3px_12px_rgba(6,43,82,0.06)] hover:shadow-[0_10px_24px_rgba(6,43,82,0.12)] transition-shadow flex flex-col justify-between"
    >
      <div>
        {/* Image Container */}
        <div className="relative aspect-[16/11] w-full bg-[#FFF9F1] overflow-hidden">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          {/* Discount Badge */}
          {product.discountPercent > 0 && (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#062B52] text-[#F2C75C] text-[10px] font-bold tracking-wide shadow">
              {product.discountPercent}% OFF
            </span>
          )}

          {/* Wishlist Heart Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleWishlist(product)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                wishlisted ? 'fill-rose-500 text-rose-500' : 'text-[#062B52]'
              }`}
            />
          </motion.button>
        </div>

        {/* Product Info */}
        <div className="p-3.5 pb-2">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B8860B]">
              {product.categoryLabel}
            </span>
            {product.isSampleData && (
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#F6EBDD] text-[#062B52]/75">
                Sample Est.
              </span>
            )}
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-heading-brand font-bold text-sm sm:text-[15px] text-[#062B52] group-hover:text-[#D9A51F] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-heading-brand font-extrabold text-base text-[#062B52]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#062B52]/50 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Add to Cart Button */}
      <div className="p-3.5 pt-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => addToCart(product, 1)}
          className="w-full py-2 px-3 rounded-lg bg-[#062B52] hover:bg-[#041E3A] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5 text-[#F2C75C]" />
          <span>Add to Cart</span>
        </motion.button>
      </div>
    </motion.article>
  );
}
