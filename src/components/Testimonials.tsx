"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const reviews = [
  {
    headline: 'Exceeded our expectations',
    quote:
      'Luma Softs transformed our business with an exceptional custom web platform. The speed, design, and UI responsiveness exceeded our expectations. Highly recommended in Karachi!',
    name: 'Ali Raza',
    role: 'CEO • TechNova Pakistan',
    when: '2 weeks ago',
  },
  {
    headline: 'Directly boosted conversions',
    quote:
      'The modern 3D visuals and intuitive design on our e-commerce store directly boosted our conversion rates. Amazing work by the Luma Softs team!',
    name: 'Sara Ahmed',
    role: 'Founder • Sara Boutique',
    when: '3 weeks ago',
  },
  {
    headline: 'Clean, scalable architecture',
    quote:
      'Professional, punctual, and innovative. They understood our enterprise software requirements and delivered clean, scalable architecture.',
    name: 'Usman Khan',
    role: 'Director • BuildIt Group',
    when: '1 month ago',
  },
  {
    headline: 'Streamlined support with AI',
    quote:
      'The web app and automated chatbot integrated by Luma Softs helped us streamline customer support significantly. Truly top notch service!',
    name: 'Hina Javed',
    role: 'Operations Manager • Foodies Hub',
    when: '1 month ago',
  },
  {
    headline: 'Clean code & fast turnaround',
    quote:
      'Outstanding work on our web platform and branding. Clean code, great communication, and fast turnaround.',
    name: 'Bilal Tariq',
    role: 'CTO • Apex Logistics',
    when: '2 months ago',
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  const next = () => setIdx((p) => (p + 1) % reviews.length);
  const prev = () => setIdx((p) => (p === 0 ? reviews.length - 1 : p - 1));

  return (
    <section
      id="reviews"
      className="bg-[#f9f1e7] text-[#090909] py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
      aria-labelledby="kai-reviews-heading"
    >
      <div className="heading-3d-shell flex justify-center items-center pb-5 mb-8">
        <h2
          id="kai-reviews-heading"
          className="heading-3d-red text-[clamp(32px,4.8vw,72px)] leading-[0.94] text-center"
        >
          GOOGLE REVIEWS
        </h2>
      </div>

      {/* Red Stage Card Deck */}
      <div className="max-w-[1440px] mx-auto">
        <div
          onClick={next}
          className="relative bg-[#e80000] rounded-2xl min-h-[470px] sm:min-h-[530px] p-6 sm:p-12 flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, rotate: -2, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
              exit={{ opacity: 0, rotate: 2, scale: 0.96, y: -18 }}
              transition={{ duration: 0.28 }}
              className="w-full max-w-[680px] bg-[#f9f1e7] text-[#090909] border-2 border-[#090909] rounded-2xl p-8 sm:p-12 shadow-[10px_10px_0px_#090909]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#e80000]">
                  0{idx + 1} / 0{reviews.length} · LUMA SOFTS
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] bg-[#090909] text-[#f9f1e7] px-3 py-1 rounded-full">
                  GOOGLE REVIEW · ★★★★★ 5.0
                </span>
              </div>

              <h3 className="font-barabara text-3xl sm:text-4xl text-[#090909] mt-2 mb-4">
                {reviews[idx].headline}
              </h3>
              <p className="text-base sm:text-lg text-[#49453f] leading-relaxed mb-8">
                &ldquo;{reviews[idx].quote}&rdquo;
              </p>
              <div className="pt-5 border-t border-[#090909]/15 flex items-center justify-between gap-4">
                <div>
                  <p className="font-extrabold text-sm uppercase tracking-wider text-[#090909]">
                    {reviews[idx].name}
                  </p>
                  <p className="text-xs text-[#716b64]">
                    {reviews[idx].role} · {reviews[idx].when}
                  </p>
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#716b64]">
                  TAP FOR NEXT →
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div
            className="mt-8 flex items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              className="w-11 h-11 rounded-full bg-[#090909] text-[#f9f1e7] flex items-center justify-center hover:bg-[#f9f1e7] hover:text-[#090909] transition-colors"
              aria-label="Previous Review"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              className="w-11 h-11 rounded-full bg-[#090909] text-[#f9f1e7] flex items-center justify-center hover:bg-[#f9f1e7] hover:text-[#090909] transition-colors"
              aria-label="Next Review"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
