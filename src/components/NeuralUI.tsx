"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, Pointer, HandMetal, Link2, ScanFace, X } from 'lucide-react';

interface NeuralUIProps {
  onInitialize: () => void;
  isActive: boolean;
  statusText: string;
}

export default function NeuralUI({ onInitialize, isActive, statusText }: NeuralUIProps) {
  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 md:p-12">
      {/* Top Header */}
      <div className="flex flex-col gap-1 self-start">
        <div className="flex items-center gap-3">
          <ScanFace className="text-[#FFFFFF] w-8 h-8" />
          <h2 className="text-[#FFFFFF] font-black text-2xl tracking-widest uppercase ">
            Neural Navigation
          </h2>
        </div>
        <p className="text-white/70 text-sm font-mono mt-2 uppercase tracking-wide">
          Play a game with some neural projects
        </p>
      </div>

      {/* Center Legends */}
      <div className="flex flex-col gap-6 self-start max-w-sm mt-12 bg-black/40 p-6 rounded-2xl backdrop- border border-white/5 pointer-events-auto">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10">
            <Pointer className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white tracking-wide uppercase text-sm">Simplified Rotation</h3>
            <p className="text-white/60 text-sm">One Finger: Look Around</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10">
            <Hand className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white tracking-wide uppercase text-sm">Open Palm: Zoom</h3>
            <p className="text-white/60 text-sm">Hold Palm: Control Z-Depth</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10">
            <HandMetal className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white tracking-wide uppercase text-sm">Peace Sign: Speed</h3>
            <p className="text-white/60 text-sm">Peace Sign: Warp Simulation</p>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-col items-center self-center md:self-start mt-auto w-full max-w-sm pointer-events-auto">
        <AnimatePresence>
          {statusText && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-[#FFFFFF] text-sm font-mono mb-4 text-center"
            >
              &gt; {statusText}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={onInitialize}
          className={`w-full py-4 px-8 rounded-lg font-bold tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 ${
            isActive 
              ? 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              : 'bg-[#FFFFFF] text-white hover:bg-[#CCCCCC] hover:scale-[1.02]'
          }`}
        >
          {isActive ? (
            <>
              <X className="w-5 h-5" /> Terminate Link
            </>
          ) : (
            <>
              <Link2 className="w-5 h-5" /> Initialize Neural Link
            </>
          )}
        </button>
      </div>
    </div>
  );
}
