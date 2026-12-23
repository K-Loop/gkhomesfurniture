import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const REASONS = [
  'Factory Price',
  'Premium Quality',
  'Wide Collection',
  'Trusted by Thousands',
];

export default function WhyChooseUs() {
  return (
    <div className="gsap-why-card relative rounded-2xl bg-gradient-to-br from-[#FBF1EB] via-[#FAF0E6] to-[#F6E8DE] border border-[#EAD8CB] p-5 shadow-[0_4px_16px_rgba(6,43,82,0.06)] overflow-hidden flex flex-col justify-between h-full">
      <div className="relative z-10">
        <p className="font-script-brand text-[26px] leading-none text-[#062B52] mb-0.5">
          Why Choose
        </p>
        <h3 className="font-heading-brand font-extrabold text-[17px] text-[#062B52] leading-snug mb-3.5">
          GK Homes Furniture?
        </h3>

        <ul className="space-y-2">
          {REASONS.map((reason) => (
            <li
              key={reason}
              className="flex items-center gap-2 text-[13px] font-semibold text-[#062B52]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#D9A51F] fill-[#D9A51F]/15 shrink-0" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Subtle house + chair line illustration matching reference */}
      <svg
        viewBox="0 0 100 90"
        aria-hidden="true"
        className="absolute -bottom-1 right-1 w-24 h-22 text-[#062B52]/15 pointer-events-none"
      >
        <path
          d="M12 42 L50 12 L88 42 M22 35 V80 H78 V35"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 52 H64 V64 H36 Z M33 58 V72 M67 58 V72 M42 64 V72 M58 64 V72"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
