import React, { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleHireMeWhatsApp = () => {
    const message = encodeURIComponent(
      'Hello Engr. Micheal (ION SupaCalc Structures & Construction Ltd),\n\nI visited your website and would like to HIRE YOU for an engineering and construction project. Kindly let me know how we can proceed with consultations and drawings.'
    );
    window.open(`https://wa.me/2348108900413?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Hover Bubble */}
      {showTooltip && (
        <div className="mb-2 p-3 bg-white text-slate-800 text-xs rounded-2xl shadow-2xl border-2 border-emerald-500/30 max-w-xs animate-in slide-in-from-bottom-3 duration-300 relative">
          <div className="flex items-center justify-between gap-3 mb-1">
            <span className="font-extrabold text-emerald-600 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Hire Me on WhatsApp!
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="text-slate-400 hover:text-slate-600 p-0.5"
              aria-label="Close message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-slate-600 leading-snug">
            Need structural designs, BOQ, or site supervision? Click to hire Engr. Micheal directly on WhatsApp (<strong>08108900413</strong>).
          </p>
          <div className="mt-2 pt-1 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] text-emerald-600 font-mono font-bold">Online Now</span>
            <button
              onClick={handleHireMeWhatsApp}
              className="text-[10px] font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-2 py-0.5 rounded-md"
            >
              Chat Direct
            </button>
          </div>
        </div>
      )}

      {/* Main Hovering Action Button */}
      <div className="relative group">
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-75 animate-ping pointer-events-none" />

        <button
          onClick={handleHireMeWhatsApp}
          onMouseEnter={() => setShowTooltip(true)}
          className="relative px-4 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-full shadow-2xl hover:shadow-emerald-500/40 flex items-center gap-2.5 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/40"
          aria-label="Hire Me on WhatsApp"
          title="Hire Engr. Micheal on WhatsApp (08108900413)"
        >
          <MessageCircle className="w-6 h-6 fill-white stroke-none group-hover:scale-110 transition-transform" />
          <span className="font-extrabold text-xs tracking-wider uppercase pr-1">
            Hire Me
          </span>
        </button>
      </div>
    </div>
  );
};
