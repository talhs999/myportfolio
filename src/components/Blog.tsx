"use client";
import { motion } from 'framer-motion';

export default function Blog() {
  const articles = [
    { date: "Oct 12, 2026", title: "Why Every Brand Needs a Cloud DevOps Strategy", excerpt: "Moving beyond basic hosting to ensure zero-downtime and massive scale." },
    { date: "Sep 28, 2026", title: "Building a WhatsApp AI Agent with n8n and Gemini", excerpt: "A deep dive into connecting language models with messaging protocols." },
    { date: "Aug 15, 2026", title: "The Anatomy of a Logo That Actually Builds Trust", excerpt: "Design principles for establishing authority in crowded markets." }
  ];

  return (
    <section className="py-20 px-8 lg:px-20 bg-surface-base">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-sans font-black text-4xl lg:text-5xl uppercase mb-12 text-surface-raised">Thoughts</h2>
        <div className="space-y-6">
          {articles.map((article, i) => (
            <motion.a 
              key={i}
              href="#"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group block border-b border-white/10 pb-6 hover:border-surface-raised transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-mono text-text-tertiary mb-2">{article.date}</p>
                  <h3 className="text-2xl font-bold text-surface-raised group-hover:text-[#d4b4b4] transition-colors">{article.title}</h3>
                </div>
                <p className="text-text-secondary/70 max-w-md">{article.excerpt}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
