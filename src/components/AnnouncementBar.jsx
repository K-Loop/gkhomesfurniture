import React from 'react';
import { Truck, MapPin } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import { BUSINESS_INFO } from '../data/products';

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-[#041E3A] text-white text-xs sm:text-[13px] py-1.5 px-4 border-b border-[#062B52]">
      <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-3">
        {/* Left spacer for centering on desktop */}
        <div className="hidden sm:block w-20" aria-hidden="true" />

        {/* Center text */}
        <div className="flex items-center justify-center gap-2 font-medium tracking-wide mx-auto sm:mx-0">
          <Truck className="w-4 h-4 text-[#F2C75C] shrink-0" />
          <span>Pan India Delivery</span>
          <span className="text-white/50">|</span>
          <span>Factory Outlet - Raichur</span>
        </div>

        {/* Right social & location icons */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GK Homes Furniture Instagram"
            className="text-white/90 hover:text-[#F2C75C] transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href={BUSINESS_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GK Homes Furniture YouTube"
            className="text-white/90 hover:text-[#F2C75C] transition-colors"
          >
            <YoutubeIcon className="w-4 h-4" />
          </a>
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GK Homes Furniture Location"
            className="text-white/90 hover:text-[#F2C75C] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
