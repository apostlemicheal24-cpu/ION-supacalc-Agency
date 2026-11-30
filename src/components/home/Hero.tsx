import React from 'react';
import { CompanyInformation, FounderProfile } from '../../types';
import { ArrowRight, HardHat, MessageCircle } from 'lucide-react';

interface HeroProps {
  company: CompanyInformation;
  founder: FounderProfile;
  onRequestQuote: () => void;
  onExploreProjects: () => void;
  onViewFounder: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  founder,
  onRequestQuote,
  onExploreProjects,
  onViewFounder,
}) => {
  const founderPhoto =
    founder?.photoUrl || 'https://i.ibb.co/C55L0Zk9/1778308547213.jpg';

  const handleHireMeWhatsApp = () => {
    const message = encodeURIComponent(
      'Hello Engr. Micheal (ION SupaCalc Structures & Construction Ltd),\n\nI visited your website and would like to HIRE YOU for a structural engineering / construction project. Please let me know how we can proceed with calculations, drawings, and supervision.'
    );
    window.open(`https://wa.me/2348108900413?text=${message}`, '_blank');
  };

  return (
    <section
      id="home"
      className="relative pt-20 sm:pt-24 pb-8 sm:pb-12 bg-white overflow-hidden"
    >
      {/* Background Architectural Framework Visual */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/aistudio/file_00000000af1c82438a6cc5d5f94e0b9a_14e1c9f6.png"
          alt="ION SupaCalc Structural Framework Building"
          className="w-full h-full object-cover object-right md:object-[78%_center] opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 sm:via-white/90 to-blue-50/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Column: Core Identity & Actions */}
          <div className="lg:col-span-7 flex flex-col space-y-4 max-w-2xl">
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#0072CE]">
              Building a Better Tomorrow
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#072147] leading-[1.08]">
              ION Supa<span className="text-[#F36F21]">Calc</span>
              <span className="block text-xl sm:text-3xl lg:text-4xl font-medium text-[#072147] mt-1">
                Structures &amp; <span className="text-[#F36F21]">Construction</span> Ltd
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Structural engineering calculations, CAD detailing, and construction supervision across Nigeria.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#072147] hover:bg-[#0072CE] rounded-lg transition-colors cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleHireMeWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer"
                title="Hire Engr. Micheal directly on WhatsApp (08108900413)"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                <span>Hire Me</span>
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center px-4 py-2.5 sm:py-3 text-xs font-semibold uppercase tracking-wider text-[#072147] hover:text-[#0072CE] border border-slate-300 hover:border-[#0072CE] rounded-lg transition-colors cursor-pointer bg-white"
              >
                Get a Quote
              </button>
            </div>

            {/* Compact Mobile Founder Strip (keeps homepage tight on phones) */}
            <div className="flex lg:hidden items-center gap-3.5 p-3 bg-white/95 rounded-xl border border-slate-200 shadow-xs mt-1">
              <img
                src={founderPhoto}
                alt="Iwuala Onyedikachukwu Micheal"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    '/assets/images/founder_micheal_new.jpg';
                }}
                className="w-16 h-20 rounded-lg object-cover object-top shrink-0 border border-slate-200"
              />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#F36F21]">
                  Founder &amp; Principal Engineer
                </div>
                <div className="text-sm font-bold text-[#072147] truncate">
                  Iwuala Onyedikachukwu Micheal
                </div>
                <div className="text-[11px] text-slate-500 font-mono">
                  (NnejiAkolam) · GMNSE
                </div>
                <button
                  type="button"
                  onClick={onViewFounder}
                  className="text-[11px] font-semibold text-[#0072CE] hover:underline mt-0.5 cursor-pointer"
                >
                  View Team Bio &rarr;
                </button>
              </div>
            </div>

            <div className="text-xs text-slate-500 font-medium flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Abuja &amp; Bauchi</span>
              <span className="text-slate-300">·</span>
              <span>AutoCAD, Prota Structure &amp; STAAD Pro</span>
              <span className="text-slate-300">·</span>
              <span>Nationwide Delivery</span>
            </div>
          </div>

          {/* Right Column: Clean Desktop Founder Portrait Frame */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative mx-auto max-w-[310px] xl:max-w-[330px]">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-900 aspect-[4/5]">
                <img
                  src={founderPhoto}
                  alt="Iwuala Onyedikachukwu Micheal - Founder & Principal Structural Engineer"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      '/assets/images/founder_micheal_new.jpg';
                  }}
                  className="w-full h-full object-cover object-top"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#072147]/95 via-[#072147]/15 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#F36F21] flex items-center gap-1.5 mb-1">
                    <HardHat className="w-3.5 h-3.5" />
                    <span>Founder &amp; Principal Engineer</span>
                  </div>
                  <div className="text-base font-bold leading-tight">
                    Iwuala Onyedikachukwu Micheal
                  </div>
                  <div className="mt-2 pt-2 border-t border-white/15 flex items-center justify-between text-[11px] text-slate-300">
                    <span className="font-mono">(NnejiAkolam) · GMNSE</span>
                    <button
                      type="button"
                      onClick={onViewFounder}
                      className="text-amber-300 hover:text-white font-semibold transition-colors cursor-pointer"
                    >
                      View Bio &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
