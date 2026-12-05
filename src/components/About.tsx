"use client";
import { motion } from 'framer-motion';
import { Code2, ShoppingBag, Bot, Palette, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

const services = [
  {
    title: 'Full-Stack Web Developer',
    desc: 'Next.js, React, TypeScript, PHP & MySQL architectures built for speed and scale.',
    icon: <Code2 size={28} className="text-[#22d3ee]" />,
  },
  {
    title: 'WordPress & E-Commerce',
    desc: 'Custom WordPress themes, plugins, WooCommerce & Shopify high-converting stores.',
    icon: <ShoppingBag size={28} className="text-[#38bdf8]" />,
  },
  {
    title: 'Agentic AI & Automation',
    desc: 'Python AI agents, MCP tools, RAG chatbots & n8n WhatsApp automation pipelines.',
    icon: <Bot size={28} className="text-[#22d3ee]" />,
  },
  {
    title: 'UI/UX & Brand Designer',
    desc: 'Figma product design, Photoshop graphics, corporate branding & social media kits.',
    icon: <Palette size={28} className="text-[#38bdf8]" />,
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#030712] border-t border-[#38bdf8]/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm sm:text-base text-[#38bdf8] uppercase tracking-wider font-semibold">
            Introduction
          </p>
          <h2 className="text-white font-black md:text-[52px] sm:text-[42px] text-[32px] mt-1">
            Overview.
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-[#94a3b8] text-[16px] sm:text-[17px] max-w-3xl leading-[30px]"
        >
          I&apos;m <strong className="text-white">Muhammad Talha Khan</strong>, Co-Founder of{' '}
          <a
            href={CONTACT_INFO.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#22d3ee] underline underline-offset-4 hover:text-white transition-colors"
          >
            Luma Softs
          </a>{' '}
          (alongside Mustufa Ali &amp; Arhum Noman). With 2+ years of hands-on experience in TypeScript, JavaScript, React, Next.js, WordPress, PHP, and Python Agentic AI, I partner with clients worldwide to ship fast, scalable, and user-friendly digital products.
        </motion.p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={CONTACT_INFO.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0ea5e9]/15 border border-[#38bdf8]/40 text-[#38bdf8] text-sm font-semibold hover:bg-[#0ea5e9] hover:text-white transition-all"
          >
            <span>Visit LumaSofts.com</span>
            <ArrowUpRight size={16} />
          </a>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-white text-sm font-semibold hover:border-[#22d3ee] transition-all"
          >
            <span>LinkedIn Profile</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="card-cyan-border rounded-2xl p-7 min-h-[250px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="w-14 h-14 rounded-xl bg-[#22d3ee]/10 border border-[#22d3ee]/25 flex items-center justify-center">
                {service.icon}
              </div>
              <div>
                <h3 className="text-white text-[19px] font-bold mb-2">{service.title}</h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
