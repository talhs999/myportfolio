"use client";
import Link from 'next/link';
import { MessageCircle, Globe, ExternalLink, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-[#38bdf8]/15 pt-16 pb-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="font-extrabold text-2xl text-white">
                Talha<span className="text-[#22d3ee]">.</span>
              </span>
            </Link>
            <p className="text-sm text-[#94a3b8] leading-relaxed max-w-sm">
              Muhammad Talha Khan — Full-Stack Developer, UI/UX Designer &amp; Agentic AI Engineer. Co-Founder of{' '}
              <a
                href={CONTACT_INFO.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#38bdf8] hover:underline"
              >
                Luma Softs
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:border-[#38bdf8]/40 transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:border-[#38bdf8]/40 transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#94a3b8]">
              <li><Link href="/#about" className="hover:text-[#22d3ee] transition-colors">About</Link></li>
              <li><Link href="/#experience" className="hover:text-[#22d3ee] transition-colors">Experience</Link></li>
              <li><Link href="/#skills" className="hover:text-[#22d3ee] transition-colors">Tech Stack</Link></li>
              <li><Link href="/#work" className="hover:text-[#22d3ee] transition-colors">Projects</Link></li>
              <li><Link href="/#contact" className="hover:text-[#22d3ee] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] mb-4">
              Legal &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#94a3b8]">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#22d3ee] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#22d3ee] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#22d3ee] transition-colors">
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={CONTACT_INFO.whatsappPrimary.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-white hover:text-[#25d366] transition-colors"
              >
                <MessageCircle size={16} className="text-[#25d366]" />
                <span>{CONTACT_INFO.whatsappPrimary.display} (Primary)</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappSecondary.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-[#cbd5e1] hover:text-[#25d366] transition-colors"
              >
                <Phone size={15} className="text-[#38bdf8]" />
                <span>{CONTACT_INFO.whatsappSecondary.display} (Secondary)</span>
              </a>
              <a
                href={CONTACT_INFO.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-lg bg-[#0ea5e9]/15 border border-[#38bdf8]/35 text-[#38bdf8] text-xs font-semibold hover:bg-[#0ea5e9] hover:text-white transition-all"
              >
                <Globe size={14} />
                <span>Contact on LumaSoft.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#64748b]">
          <p>© {new Date().getFullYear()} Muhammad Talha Khan. All rights reserved.</p>
          <p>
            Built with Next.js &amp; Three.js • Co-Founder @{' '}
            <a href={CONTACT_INFO.agencyUrl} target="_blank" rel="noreferrer" className="text-[#38bdf8] hover:underline">
              Luma Softs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
