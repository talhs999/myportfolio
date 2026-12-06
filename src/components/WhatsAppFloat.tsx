"use client";
import { useState } from 'react';
import { MessageCircle, X, Globe, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 bg-[#090909] text-[#f9f1e7] border border-white/20 shadow-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between pb-2 border-b border-white/15">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#f9f1e7]">
              Chat with Talha Khan
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-white/60 hover:text-white"
              aria-label="Close WhatsApp Menu"
            >
              <X size={16} />
            </button>
          </div>

          <a
            href={CONTACT_INFO.whatsappPrimary.link}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3 bg-[#25d366]/15 border border-[#25d366]/40 hover:bg-[#25d366]/25 transition-colors"
          >
            <MessageCircle size={18} className="text-[#25d366] flex-shrink-0" />
            <div>
              <p className="text-xs font-extrabold text-[#f9f1e7]">WhatsApp Primary</p>
              <p className="text-[11px] text-[#25d366]">{CONTACT_INFO.whatsappPrimary.display}</p>
            </div>
          </a>

          <a
            href={CONTACT_INFO.whatsappSecondary.link}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3 bg-white/5 border border-white/15 hover:bg-white/10 transition-colors"
          >
            <Phone size={18} className="text-[#f9f1e7] flex-shrink-0" />
            <div>
              <p className="text-xs font-extrabold text-[#f9f1e7]">WhatsApp Secondary</p>
              <p className="text-[11px] text-[#bdb8b0]">{CONTACT_INFO.whatsappSecondary.display}</p>
            </div>
          </a>

          <a
            href={CONTACT_INFO.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3 bg-[#e80000]/15 border border-[#e80000]/40 hover:bg-[#e80000]/25 transition-colors"
          >
            <Globe size={18} className="text-[#e80000] flex-shrink-0" />
            <div>
              <p className="text-xs font-extrabold text-[#f9f1e7]">Contact on LumaSofts</p>
              <p className="text-[11px] text-[#e80000]">lumasofts.com</p>
            </div>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#090909] text-[#f9f1e7] border border-[#f9f1e7]/20 font-extrabold text-xs uppercase tracking-wider shadow-xl hover:bg-[#e80000] transition-all cursor-pointer"
        aria-label="Open WhatsApp Contact Options"
      >
        <span className="w-2 h-2 rounded-full bg-[#25d366] animate-pulse" />
        <MessageCircle size={17} />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
