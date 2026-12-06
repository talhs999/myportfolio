"use client";
import Link from 'next/link';
import { CONTACT_INFO } from '../data/portfolio';

const contactRows = [
  {
    label: 'WHATSAPP PRIMARY',
    value: CONTACT_INFO.whatsappPrimary.display,
    href: CONTACT_INFO.whatsappPrimary.link,
  },
  {
    label: 'WHATSAPP SECONDARY',
    value: CONTACT_INFO.whatsappSecondary.display,
    href: CONTACT_INFO.whatsappSecondary.link,
  },
  {
    label: 'EMAIL',
    value: CONTACT_INFO.email.toUpperCase(),
    href: `mailto:${CONTACT_INFO.email}`,
  },
  {
    label: 'AGENCY',
    value: 'LUMASOFTS.COM',
    href: CONTACT_INFO.agencyUrl,
  },
];

const footerLinks = [
  { label: 'ABOUT', href: '/#about' },
  { label: 'SERVICES', href: '/#services' },
  { label: 'WORK', href: '/#work' },
  { label: 'SKILLS', href: '/#skills' },
  { label: 'REVIEWS', href: '/#reviews' },
  { label: 'RESUME', href: '/#resume' },
  { label: 'LINKEDIN', href: CONTACT_INFO.linkedinUrl, external: true },
  { label: 'GITHUB', href: CONTACT_INFO.githubUrl, external: true },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#f9f1e7] text-[#090909] border-t border-[#090909]/15 overflow-hidden"
      aria-labelledby="footer-heading"
    >
      <div className="max-w-[1760px] mx-auto px-6 sm:px-12 lg:px-24 pt-10 pb-8">
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap justify-between items-center gap-4 pb-3.5 border-b border-[#090909]/12 text-[11px] font-extrabold uppercase tracking-[0.13em]">
          <span>KARACHI, PAKISTAN — AVAILABLE WORLDWIDE</span>
          <span>CO-FOUNDER @ LUMA SOFTS</span>
        </div>

        {/* Main 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-24 py-16 lg:py-24 border-b border-[#090909]/12">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#e80000] mb-6">
              READY WHEN YOU ARE
            </p>
            <h2
              id="footer-heading"
              className="font-barabara text-[clamp(52px,6.7vw,110px)] font-black leading-[0.97] tracking-[-0.025em] text-[#090909]"
            >
              LET&apos;S MAKE IT <em className="text-[#e80000] not-italic">HAPPEN.</em>
            </h2>
            <p className="text-[#514b44] text-[clamp(15px,1.22vw,19px)] leading-[1.6] max-w-[480px] mt-7">
              Have a website, custom software, or AI automation project in mind? Reach out directly on WhatsApp or connect through Luma Softs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CONTACT_INFO.whatsappPrimary.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#090909] text-[#f9f1e7] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.08em] hover:bg-[#e80000] transition-colors"
              >
                <span>START ON WHATSAPP</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={CONTACT_INFO.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#090909] text-[#090909] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.08em] hover:bg-[#090909] hover:text-[#f9f1e7] transition-colors"
              >
                <span>CONTACT ON LUMASOFT.COM</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col pt-1 min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] mb-4">
              DIRECT CHANNELS
            </p>
            {contactRows.map((row) => (
              <a
                key={row.label}
                href={row.href}
                target={row.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={row.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="group flex flex-col gap-2 py-4 border-b border-[#090909]/12 last:border-b-0 hover:text-[#e80000] transition-colors"
              >
                <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#7a7167]">
                  {row.label}
                </span>
                <span className="font-barabara text-[clamp(20px,2vw,34px)] leading-[1.2] tracking-[-0.015em] flex items-baseline justify-between gap-3 break-all">
                  <span>{row.value}</span>
                  <span className="font-sans text-2xl font-medium transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 flex-shrink-0">
                    ↗
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Links & Policies Row */}
        <div className="grid grid-cols-1 md:grid-cols-[0.75fr_1.7fr_auto] items-start gap-8 py-8">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.15em]">
            MUHAMMAD TALHA KHAN
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-8 text-xs font-extrabold uppercase tracking-[0.08em]">
            {footerLinks.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#e80000] transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-[#e80000] transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="flex flex-wrap gap-5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#716b64]">
            <Link href="/privacy-policy" className="hover:text-[#e80000] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#e80000] transition-colors">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-[#e80000] transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>

        <div className="pt-4 border-t border-[#090909]/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-[#716b64] font-semibold">
          <span>© {new Date().getFullYear()} Muhammad Talha Khan. All rights reserved.</span>
          <span>Built in Karachi, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
