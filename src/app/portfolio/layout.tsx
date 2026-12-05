"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const links = [
    { name: 'Websites', href: '/portfolio/websites' },
    { name: 'AI & Automation', href: '/portfolio/ai' },
    { name: 'Graphics', href: '/portfolio/graphics' },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        
        <header className="mb-16 text-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Featured <span className="text-white/40">Work</span>
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            A curated selection of my digital craftsmanship across Full-Stack Web Development, Agentic AI Engineering, and Graphic Design.
          </p>
        </header>

        {/* Sub-Navigation */}
        <nav className="flex flex-wrap justify-center gap-4 mb-16">
          {links.map(link => {
            const isActive = pathname.includes(link.href);
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={`px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 border ${
                  isActive 
                    ? 'bg-white text-black border-white ' 
                    : 'bg-black text-white/70 border-white/20 hover:border-white/50 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Category Content */}
        <div className="relative">
          {children}
        </div>
      </div>
    </div>
  );
}
