import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingCart,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Clock,
  Plus,
  Minus,
} from 'lucide-react';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart, toggleWishlist, isWishlisted, setIsCartOpen } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedImage(0);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!product) {
    return (
      <main className="max-w-[1380px] mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-heading-brand font-extrabold text-2xl text-[#062B52] mb-3">
          Product Not Found
        </h1>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#062B52] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Collection
        </Link>
      </main>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const wishlisted = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8 sm:py-10"
    >
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-xs text-[#062B52]/70 font-medium">
        <Link to="/" className="hover:text-[#062B52]">Home</Link>
        <span>/</span>
        <Link to={`/shop/${product.category}`} className="hover:text-[#062B52]">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[#062B52] font-semibold">{product.name}</span>
      </div>

      {/* Product Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="aspect-[16/11] w-full rounded-2xl overflow-hidden bg-white border border-[#EADBC8] shadow-sm">
            <img
              src={gallery[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`w-24 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    selectedImage === idx
                      ? 'border-[#D9A51F] shadow'
                      : 'border-[#EADBC8] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#EADBC8] rounded-2xl p-6 sm:p-8 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B8860B]">
                {product.categoryLabel}
              </span>
              {product.isSampleData && (
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F6EBDD] text-[#062B52]">
                  Sample Catalog Data
                </span>
              )}
            </div>

            <h1 className="font-heading-brand font-extrabold text-2xl sm:text-3xl text-[#062B52] mb-3">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-heading-brand font-extrabold text-2xl text-[#062B52]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#062B52]/50 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discountPercent > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#062B52] text-[#F2C75C] text-xs font-bold">
                  {product.discountPercent}% OFF (Sample)
                </span>
              )}
            </div>

            <p className="text-sm text-[#062B52]/80 leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Specs */}
            <div className="rounded-xl bg-[#FFF9F1] border border-[#EADBC8] p-4 space-y-2 text-xs mb-5">
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-[#062B52]/70">Dimensions:</span>
                <span className="font-bold text-[#062B52] text-right">{product.dimensions}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-[#062B52]/70">Material:</span>
                <span className="font-bold text-[#062B52] text-right">{product.material}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-[#062B52]/70">Pricing Note:</span>
                <span className="font-bold text-[#B8860B] text-right">{product.warranty}</span>
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs font-medium text-[#062B52]">
                  <CheckCircle2 className="w-4 h-4 text-[#D9A51F] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-4 border-t border-[#F6EBDD]">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#EADBC8] rounded-full bg-[#FFF9F1] px-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-[#062B52] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-bold text-[#062B52]">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2 text-[#062B52] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, qty);
                  setIsCartOpen(true);
                }}
                className="flex-1 py-3 px-5 rounded-full bg-[#062B52] hover:bg-[#041E3A] text-white font-heading-brand font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4 text-[#F2C75C]" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className="p-3 rounded-full border border-[#EADBC8] bg-[#FFF9F1] hover:bg-[#F6EBDD] transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    wishlisted ? 'fill-rose-500 text-rose-500' : 'text-[#062B52]'
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#062B52]/70 pt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D9A51F]" />
                {BUSINESS_INFO.location}, Raichur
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#D9A51F]" />
                {BUSINESS_INFO.hours}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section>
        <h2 className="font-heading-brand font-extrabold text-xl text-[#062B52] mb-5">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </motion.main>
  );
}
