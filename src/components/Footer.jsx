import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import BrandLogo from './BrandLogo';
import { BUSINESS_INFO } from '../data/products';

export default function Footer() {
  return (
    <footer className="gsap-reveal-section bg-[#041E3A] text-white border-t-4 border-[#D9A51F]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <BrandLogo className="w-12 h-12 shrink-0" darkBg />
              <div>
                <h3 className="font-heading-brand font-extrabold text-base tracking-wide text-white">
                  {BUSINESS_INFO.shortBrand}
                </h3>
                <p className="text-[11px] font-semibold tracking-wider text-[#F2C75C]">
                  {BUSINESS_INFO.subtitle}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 italic font-medium">
              “{BUSINESS_INFO.tagline}”
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading-brand font-bold text-sm uppercase tracking-wider text-[#F2C75C] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/" className="hover:text-[#F2C75C] transition-colors">Home</Link></li>
              <li><Link to="/shop/sofas" className="hover:text-[#F2C75C] transition-colors">Sofas</Link></li>
              <li><Link to="/shop/beds" className="hover:text-[#F2C75C] transition-colors">Beds</Link></li>
              <li><Link to="/shop/mattresses" className="hover:text-[#F2C75C] transition-colors">Mattresses</Link></li>
              <li><Link to="/shop/furniture" className="hover:text-[#F2C75C] transition-colors">Furniture</Link></li>
              <li><Link to="/about" className="hover:text-[#F2C75C] transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h4 className="font-heading-brand font-bold text-sm uppercase tracking-wider text-[#F2C75C] mb-4">
              Customer Support
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/contact" className="hover:text-[#F2C75C] transition-colors">Contact Us</Link></li>
              <li><Link to="/policy/delivery" className="hover:text-[#F2C75C] transition-colors">Delivery Information</Link></li>
              <li><Link to="/policy/returns" className="hover:text-[#F2C75C] transition-colors">Return Policy</Link></li>
              <li><Link to="/policy/privacy" className="hover:text-[#F2C75C] transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h4 className="font-heading-brand font-bold text-sm uppercase tracking-wider text-[#F2C75C] mb-4">
              Contact Details
            </h4>
            <div className="space-y-2.5 text-sm text-white/85">
              <p className="font-bold text-white">{BUSINESS_INFO.brandName}</p>
              <p>{BUSINESS_INFO.subtitle.replace(', ', ', ')}</p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F2C75C] shrink-0" />
                <span>{BUSINESS_INFO.location}, Raichur</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F2C75C] shrink-0" />
                <span>Business Hours: {BUSINESS_INFO.hoursFormatted}</span>
              </p>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-[#062B52] hover:bg-[#D9A51F] hover:text-[#041E3A] flex items-center justify-center transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={BUSINESS_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-[#062B52] hover:bg-[#D9A51F] hover:text-[#041E3A] flex items-center justify-center transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps Location"
                  className="w-9 h-9 rounded-full bg-[#062B52] hover:bg-[#D9A51F] hover:text-[#041E3A] flex items-center justify-center transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/70">
        © 2026 GK Homes Furniture. All Rights Reserved.
      </div>
    </footer>
  );
}
