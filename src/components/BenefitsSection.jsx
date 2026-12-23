import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Gift } from 'lucide-react';

const BENEFITS = [
  { icon: Truck, label: 'Pan India Delivery' },
  { icon: ShieldCheck, label: 'Secure Payments' },
  { icon: RefreshCw, label: 'Easy Returns' },
  { icon: Gift, label: 'Exclusive Offers' },
];

export default function BenefitsSection() {
  return (
    <section
      aria-label="Shopping Benefits"
      className="gsap-reveal-section max-w-[1380px] mx-auto px-4 sm:px-6 py-4"
    >
      <div className="rounded-xl bg-[#FFF9F1] border border-[#EADBC8] shadow-[0_2px_10px_rgba(6,43,82,0.04)] px-4 py-3.5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#D9A51F]/40">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center gap-3 px-3 py-1"
              >
                <Icon className="w-6 h-6 text-[#062B52] stroke-[1.8] shrink-0" />
                <span className="font-heading-brand font-bold text-sm sm:text-[15px] text-[#062B52]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
