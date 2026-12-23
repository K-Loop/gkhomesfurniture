import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldAlert } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    prepareRazorpayCheckout,
  } = useStore();
  const [checkoutNotice, setCheckoutNotice] = useState(null);

  const handleCheckout = () => {
    const result = prepareRazorpayCheckout();
    setCheckoutNotice(result.message);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setCheckoutNotice(null);
              setIsCartOpen(false);
            }}
            className="fixed inset-0 z-50 bg-[#041E3A]/55 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            aria-label="Shopping Cart"
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#FFF9F1] shadow-2xl flex flex-col border-l border-[#EADBC8]"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#062B52] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#F2C75C]" />
                <h2 className="font-heading-brand font-bold text-base">
                  Your Cart
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCheckoutNotice(null);
                  setIsCartOpen(false);
                }}
                aria-label="Close cart"
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-[#062B52]/25 mb-3" />
                  <p className="font-heading-brand font-bold text-base text-[#062B52] mb-1">
                    Your cart is empty
                  </p>
                  <p className="text-xs text-[#062B52]/65 mb-5 max-w-xs">
                    Explore our sofas, beds, mattresses, and dining furniture at factory-direct prices.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2.5 rounded-full bg-[#D9A51F] text-[#041E3A] font-heading-brand font-bold text-xs"
                  >
                    Browse Collection
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 bg-white border border-[#EADBC8] rounded-xl p-3 shadow-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover bg-[#F6EBDD] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => setIsCartOpen(false)}
                        className="font-heading-brand font-bold text-sm text-[#062B52] hover:text-[#D9A51F] line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-[#062B52]/65 mt-0.5">
                        ₹{item.price.toLocaleString('en-IN')} {item.isSampleData ? '(Sample Est.)' : ''}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#EADBC8] rounded-lg bg-[#FFF9F1]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#062B52] hover:bg-[#F6EBDD] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold text-[#062B52]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#062B52] hover:bg-[#F6EBDD] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {checkoutNotice && (
                <div className="rounded-xl bg-[#F6EBDD] border border-[#D9A51F] p-3.5 text-xs text-[#062B52] flex gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <p>{checkoutNotice}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-[#EADBC8] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#062B52]/75">Estimated Subtotal</span>
                  <span className="font-heading-brand font-extrabold text-lg text-[#062B52]">
                    ₹{cartSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3 rounded-full bg-[#E5AD24] hover:bg-[#D9A51F] text-[#041E3A] font-heading-brand font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  Proceed to Razorpay Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
