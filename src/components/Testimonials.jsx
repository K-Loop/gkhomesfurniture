import React from 'react';
import { Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/products';

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="gsap-reveal-section max-w-[1380px] mx-auto px-4 sm:px-6 py-8"
    >
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-4 mb-1.5">
          <span className="h-[1px] flex-1 max-w-[160px] bg-[#D9A51F]/50" />
          <h2
            id="testimonials-heading"
            className="font-heading-brand font-extrabold text-xl sm:text-2xl text-[#062B52]"
          >
            Customer Testimonials
          </h2>
          <span className="h-[1px] flex-1 max-w-[160px] bg-[#D9A51F]/50" />
        </div>
        <p className="text-xs text-[#062B52]/65 font-medium">
          Sample placeholder layout — genuine customer reviews will appear here once published.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SAMPLE_TESTIMONIALS.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl bg-white border border-[#EADBC8] p-6 shadow-[0_3px_14px_rgba(6,43,82,0.05)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Quote className="w-6 h-6 text-[#D9A51F]" />
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F6EBDD] text-[#062B52]/75">
                  Sample Content
                </span>
              </div>
              <p className="text-sm text-[#062B52]/85 leading-relaxed mb-4">
                “{review.text}”
              </p>
            </div>

            <div className="pt-3 border-t border-[#F6EBDD] flex items-center justify-between gap-2">
              <div>
                <p className="font-heading-brand font-bold text-sm text-[#062B52]">
                  {review.name}
                </p>
                <p className="text-xs text-[#062B52]/60">{review.location}</p>
              </div>
              <span className="text-[11px] font-semibold text-[#B8860B]">
                {review.item}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
