"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CONTACT_INFO } from '../data/portfolio';

const navLinks = [
  { label: 'ABOUT', href: '/#about' },
  { label: 'WORK', href: '/#work' },
  { label: 'SKILLS', href: '/#skills' },
  { label: 'RESUME', href: '/#resume' },
];

function HireArrow() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 15 15 5 M6 5h9v9" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="kai-header">
      <Link href="/" className="kai-brand" aria-label="TALHA — Home">
        TALHA<span>.</span>
      </Link>

      <nav className="kai-desktop-nav" aria-label="Main navigation">
        {navLinks.map((l) => (
          <Link key={l.label} href={l.href} className="kai-nav-flip" aria-label={l.label}>
            <span className="kai-nav-clip" aria-hidden="true">
              <span className="kai-nav-face">{l.label}</span>
              <span className="kai-nav-face kai-nav-face-back">{l.label}</span>
            </span>
          </Link>
        ))}
      </nav>

      <a
        href={CONTACT_INFO.whatsappPrimary.link}
        target="_blank"
        rel="noreferrer"
        className="kai-hire-btn kai-desktop-hire"
      >
        <span>HIRE ME</span>
        <HireArrow />
      </a>

      <button
        type="button"
        className={`kai-menu-toggle ${open ? 'is-open' : ''}`}
        aria-expanded={open}
        aria-label="Open navigation"
        onClick={() => setOpen((p) => !p)}
      >
        <span />
        <span />
      </button>

      {open && (
        <nav className="absolute top-full left-0 w-full bg-[#f9f1e7] border-b border-[#090909]/15 px-6 pt-3 pb-7 flex flex-col shadow-[0_18px_35px_#09090916] lg:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-4 border-b border-[#090909]/15 text-[25px] tracking-[0.04em] hover:text-[#e80000]"
              style={{ fontFamily: "'Yusei Magic', sans-serif" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={CONTACT_INFO.whatsappPrimary.link}
            target="_blank"
            rel="noreferrer"
            className="kai-hire-btn mt-5 self-start"
            style={{ fontSize: 27 }}
          >
            <span>HIRE ME</span>
            <HireArrow />
          </a>
        </nav>
      )}
    </header>
  );
}
