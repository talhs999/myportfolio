"use client";
import { useState } from 'react';
import { MessageCircle, X, Globe, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 rounded-2xl bg-[#09101f] border border-[#38bdf8]/30 shadow-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#38bdf8]">
              Chat with Talha Khan
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-white/50 hover:text-white cursor-pointer"
              aria-label="Close WhatsApp Menu"
            >
              <X size={16} />
            </button>
          </div>

          <a
            href={CONTACT_INFO.whatsappPrimary.link}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-[#25d366]/15 border border-[#25d366]/35 hover:bg-[#25d366]/25 transition-colors"
          >
            <MessageCircle size={18} className="text-[#25d366] flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">WhatsApp Primary</p>
              <p className="text-[11px] text-[#25d366]">{CONTACT_INFO.whatsappPrimary.display}</p>
            </div>
          </a>

          <a
            href={CONTACT_INFO.whatsappSecondary.link}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] transition-colors"
          >
            <Phone size={18} className="text-[#38bdf8] flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">WhatsApp Secondary</p>
              <p className="text-[11px] text-[#94a3b8]">{CONTACT_INFO.whatsappSecondary.display}</p>
            </div>
          </a>

          <a
            href={CONTACT_INFO.agencyUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-[#0ea5e9]/15 border border-[#38bdf8]/35 hover:bg-[#0ea5e9]/25 transition-colors"
          >
            <Globe size={18} className="text-[#38bdf8] flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">Contact on LumaSofts</p>
              <p className="text-[11px] text-[#38bdf8]">lumasofts.com</p>
            </div>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#25d366] text-[#03150a] font-bold text-sm shadow-xl shadow-[#25d366]/30 hover:bg-[#2be470] transition-all cursor-pointer"
        aria-label="Open WhatsApp Contact Options"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
