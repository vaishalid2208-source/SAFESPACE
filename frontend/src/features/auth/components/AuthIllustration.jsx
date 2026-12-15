import React from 'react';
import { Shield, Sparkles, HeartHandshake, EyeOff, Wind, Lock } from 'lucide-react';

/**
 * Calm, modern SVG & composition illustration for the Auth screen.
 * Visually communicates privacy, emotional sanctuary, and calm wellbeing.
 */
export const AuthIllustration = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 sm:p-12 overflow-hidden bg-gradient-to-br from-teal-800 via-teal-900 to-[#0c3632] text-white rounded-3xl shadow-calm-float">
      
      {/* Ambient background soft glow effects */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-sage-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-600/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Accent */}
      <div className="relative z-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-calm-pill bg-white/10 backdrop-blur-md border border-white/15 text-teal-100 text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5 text-teal-300" />
          <span>Closed University Community Sanctuary</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
          Your thoughts deserve a safe, judgment-free haven.
        </h2>
      </div>

      {/* Centerpiece Calm SVG Artwork */}
      <div className="relative z-10 my-8 flex items-center justify-center">
        <div className="relative w-64 h-64 flex items-center justify-center">
          
          {/* Concentric Breathing Circles */}
          <div className="absolute inset-0 rounded-full border border-teal-300/20 animate-pulse" />
          <div className="absolute inset-4 rounded-full border border-teal-400/20" />
          <div className="absolute inset-10 rounded-full bg-teal-500/10 backdrop-blur-sm border border-teal-300/30" />
          
          {/* Central Shield of Privacy */}
          <div className="relative w-28 h-28 rounded-2xl bg-gradient-to-tr from-teal-600 to-teal-500 flex flex-col items-center justify-center shadow-calm-float border border-white/25">
            <Shield className="w-12 h-12 text-white stroke-[1.8]" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-teal-100 mt-1">Private</span>
          </div>

          {/* Floating Pill: 100% Anonymous */}
          <div className="absolute -top-2 -right-4 px-3 py-1.5 rounded-calm-pill bg-white/90 backdrop-blur-md text-teal-900 border border-teal-100 shadow-calm flex items-center gap-1.5 text-xs font-bold animate-bounce duration-1000">
            <EyeOff className="w-3.5 h-3.5 text-teal-600" />
            <span>100% Anonymous</span>
          </div>

          {/* Floating Pill: Peer Support */}
          <div className="absolute -bottom-2 -left-4 px-3 py-1.5 rounded-calm-pill bg-white/90 backdrop-blur-md text-teal-900 border border-teal-100 shadow-calm flex items-center gap-1.5 text-xs font-bold">
            <HeartHandshake className="w-3.5 h-3.5 text-sage-600" />
            <span>Peer Empathy</span>
          </div>

          {/* Floating Pill: Calm Breathing */}
          <div className="absolute top-1/2 -left-8 -translate-y-1/2 px-2.5 py-1 rounded-calm-pill bg-teal-950/60 backdrop-blur-md text-teal-200 border border-teal-700/50 flex items-center gap-1.5 text-[11px]">
            <Wind className="w-3 h-3 text-teal-300" />
            <span>Calm Room</span>
          </div>
        </div>
      </div>

      {/* Footer Quote & Reassurance */}
      <div className="relative z-10 pt-4 border-t border-white/10 space-y-2">
        <div className="flex items-center gap-2 text-teal-200 text-xs">
          <Lock className="w-3.5 h-3.5 text-teal-300 shrink-0" />
          <span>Protected by Zero-Knowledge Identity Shielding</span>
        </div>
        <p className="text-xs text-teal-100/70 leading-relaxed">
          "You are never alone on this campus. Share what's heavy, breathe together, and restore balance without fear."
        </p>
      </div>

    </div>
  );
};
