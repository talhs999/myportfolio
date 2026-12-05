"use client";
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Ali',
    designation: 'CEO',
    company: 'TechWizzzards',
    testimonial:
      'Working with Talha transformed our platform. His attention to detail and modern full-stack approach is unmatched.',
  },
  {
    name: 'Sarah',
    designation: 'Founder',
    company: 'Agency Corners',
    testimonial:
      'Delivered exactly what we needed, right on time. The website is fast, clean, and converts clients effortlessly.',
  },
  {
    name: 'Waqar',
    designation: 'Director',
    company: 'Attire by Waqar',
    testimonial:
      'An absolute professional. Handled our complex e-commerce requirements with elegant, scalable solutions.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-24 px-5 sm:px-8 bg-[#030712] border-t border-[#38bdf8]/10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-sm sm:text-base text-[#38bdf8] uppercase tracking-wider font-semibold">
            What others say
          </p>
          <h2 className="text-white font-black md:text-[52px] sm:text-[42px] text-[32px] mt-1">
            Testimonials.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-cyan-border rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-[#22d3ee] font-black text-[44px] leading-none">&ldquo;</p>
                <p className="text-white text-[16px] leading-relaxed mt-2">
                  {t.testimonial}
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-white/10">
                <p className="text-white font-semibold text-base">
                  <span className="text-[#38bdf8]">@</span> {t.name}
                </p>
                <p className="mt-1 text-[#94a3b8] text-xs">
                  {t.designation} of {t.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
