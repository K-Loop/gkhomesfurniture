import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingCart, Menu, X, Heart } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Sofas', to: '/shop/sofas' },
  { label: 'Beds', to: '/shop/beds' },
  { label: 'Mattresses', to: '/shop/mattresses' },
  { label: 'Furniture', to: '/shop/furniture' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-40 w-full bg-[#FFF9F1]/95 backdrop-blur-md border-b border-[#EEDEC9] shadow-[0_2px_12px_rgba(6,43,82,0.05)]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
        {/* Left: Brand Logo + Name */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo className="w-11 h-11 sm:w-12 sm:h-12 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-tight">
            <div className="font-heading-brand font-extrabold text-[15px] sm:text-[18px] tracking-tight text-[#062B52]">
              GK HOMES FURNITURE
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.08em] text-[#B8860B]">
              FACTORY OUTLET, RAICHUR
            </div>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1.5 text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#062B52] font-semibold'
                    : 'text-[#062B52]/80 hover:text-[#062B52]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#D9A51F]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Action Icons */}
        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search products"
            className="p-2 rounded-full text-[#062B52] hover:bg-[#F6EBDD] transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist and Account"
            className="relative p-2 rounded-full text-[#062B52] hover:bg-[#F6EBDD] transition-colors"
          >
            <User className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#D9A51F]" />
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative p-2 rounded-full text-[#062B52] hover:bg-[#F6EBDD] transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#062B52] text-white text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden p-2 rounded-lg text-[#062B52] hover:bg-[#F6EBDD] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#FFF9F1] border-t border-[#EEDEC9]"
          >
            <nav className="px-4 py-3 flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F6EBDD] text-[#062B52] font-semibold border-l-4 border-[#D9A51F]'
                        : 'text-[#062B52]/85 hover:bg-[#F6EBDD]/60'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#062B52]/85 hover:bg-[#F6EBDD]/60 flex items-center gap-2"
              >
                <Heart className="w-4 h-4 text-[#D9A51F]" />
                <span>Saved Wishlist ({wishlist.length})</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
