"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { projects, Category, CONTACT_INFO } from '../data/portfolio';

type FilterTab = 'all' | Category;

const tabs: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'development', label: 'Web & E-Commerce' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'designing', label: 'Design & Branding' },
  { id: 'marketing', label: 'SEO & Growth' },
];

export default function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const currentSlide = featuredProjects[slideIndex] || projects[0];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? featuredProjects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === featuredProjects.length - 1 ? 0 : prev + 1));
  };

  const filteredProjects =
    activeTab === 'all'
      ? projects
      : projects.filter((project) => project.category === activeTab);

  return (
    <section id="work" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#050a18] border-t border-[#38bdf8]/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm sm:text-base text-[#38bdf8] uppercase tracking-wider font-semibold">
              My Work
            </p>
            <h2 className="text-white font-black md:text-[52px] sm:text-[42px] text-[32px] mt-1">
              Projects.
            </h2>
            <p className="mt-3 text-[#94a3b8] text-[15px] sm:text-[16px] max-w-2xl leading-relaxed">
              Following projects showcase my work across Luma Softs and independent engineering — complete with live demos, e-commerce platforms, and Agentic AI systems.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-[#38bdf8] mr-2">
              {String(slideIndex + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              className="w-11 h-11 rounded-xl border border-[#38bdf8]/35 flex items-center justify-center text-white hover:bg-[#38bdf8] hover:text-[#030712] transition-all cursor-pointer"
              aria-label="Previous Project"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-11 h-11 rounded-xl border border-[#38bdf8]/35 flex items-center justify-center text-white hover:bg-[#38bdf8] hover:text-[#030712] transition-all cursor-pointer"
              aria-label="Next Project"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Interactive Featured Project Slider */}
        <div className="card-cyan-border rounded-3xl overflow-hidden mb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] w-full bg-[#030712] overflow-hidden">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between h-full">
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#22d3ee]/15 text-[#22d3ee] border border-[#22d3ee]/30 mb-4">
                    {currentSlide.source}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    {currentSlide.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed mb-6">
                    {currentSlide.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-7">
                    {currentSlide.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-3 py-1 rounded-lg bg-[#0ea5e9]/10 text-[#38bdf8] border border-[#38bdf8]/20"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={currentSlide.url || CONTACT_INFO.agencyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#22d3ee] text-[#030712] font-bold text-sm hover:bg-[#38bdf8] transition-colors w-fit"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Thumbnail Strip */}
          <div className="border-t border-[#38bdf8]/15 px-4 sm:px-6 py-3.5 bg-[#030712]/80 flex items-center gap-3 overflow-x-auto hide-scrollbar">
            {featuredProjects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-all flex-shrink-0 cursor-pointer ${
                  idx === slideIndex
                    ? 'border-[#22d3ee] bg-[#22d3ee]/10'
                    : 'border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-11 h-7 object-cover rounded"
                />
                <span className="text-xs font-semibold text-white whitespace-nowrap">
                  {proj.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#22d3ee] text-[#030712]'
                  : 'bg-[#09101f] border border-[#38bdf8]/20 text-[#94a3b8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Visual Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.url || CONTACT_INFO.agencyUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.08 }}
              className="group card-cyan-border rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
            >
              <div>
                <div className="relative w-full h-[210px] rounded-xl overflow-hidden bg-[#030712] mb-5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#030712]/85 border border-[#38bdf8]/35 flex items-center justify-center text-[#22d3ee] group-hover:bg-[#22d3ee] group-hover:text-[#030712] transition-all">
                    <ExternalLink size={15} />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-white font-bold text-xl group-hover:text-[#22d3ee] transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#38bdf8]">
                    {project.source}
                  </span>
                </div>
                <p className="text-[#94a3b8] text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-medium text-[#38bdf8]">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
