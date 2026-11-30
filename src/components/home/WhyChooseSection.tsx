import React from 'react';
import {
  CheckCircle2,
  ShieldAlert,
  Binary,
  Scale,
  Eye,
  Layers,
  FileCheck2,
  Users2,
  Compass,
} from 'lucide-react';

export const WhyChooseSection: React.FC = () => {
  const points = [
    {
      title: 'Integrity in Professional Dealings',
      desc: 'Honest billing, zero fraudulent material shortcuts, and complete transparency on technical realities.',
      icon: Scale,
    },
    {
      title: 'Engineering-Based Decision-Making',
      desc: 'All structural recommendations are backed by finite element calculations, not guesswork or hearsay.',
      icon: Binary,
    },
    {
      title: 'Meticulous Attention to Structural Details',
      desc: 'Detailed rebar schedules, lap lengths, beam-column joint confinements, and anchorage specifications.',
      icon: Eye,
    },
    {
      title: 'Uncompromising Commitment to Quality',
      desc: 'Mandatory slump tests, 28-day concrete cube crush testing, and certified steel tensile verification.',
      icon: FileCheck2,
    },
    {
      title: 'Effective Project Coordination',
      desc: 'Harmonizing architectural aesthetics, MEP ductwork, and structural load paths to eliminate site clashes.',
      icon: Users2,
    },
    {
      title: 'Client-Focused Communication',
      desc: 'Clear milestone briefings, photographic progress updates, and readily accessible site management.',
      icon: Compass,
    },
    {
      title: 'Professional Documentation',
      desc: 'Exhaustive calculation sheets, bar bending schedules, as-built drawings, and municipal compliance packs.',
      icon: Layers,
    },
    {
      title: 'Aesthetic & Functional Solutions',
      desc: 'Resolving long-span cantilevers and spacious open layouts while maintaining optimal structural rigidity.',
      icon: CheckCircle2,
    },
    {
      title: 'Commitment to Safety & Standards',
      desc: 'Strict adherence to British Standards (BS 8110), Eurocodes, and the Nigerian National Building Code.',
      icon: ShieldAlert,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0072CE]">
            <span className="w-6 h-0.5 bg-[#F36F21]" />
            <span>The ION SupaCalc Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Why Choose ION SupaCalc?
          </h2>
          <div className="w-16 h-1 bg-[#0072CE] mt-4 mb-4" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            In an era where structural failures and substandard construction pose serious risks, ION SupaCalc stands as a bastion of technical discipline, safety, and engineering rigor.
          </p>
        </div>

        {/* 9-Point Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-slate-50/70 rounded-xl border border-slate-200/80 hover:border-[#0072CE]/40 hover:bg-white hover:shadow-md transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  {pt.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main Statement Banner */}
        <div className="mt-14 p-8 sm:p-10 bg-[#0B1E36] text-white rounded-2xl border border-slate-800 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F36F21]">
              Our Operating Philosophy
            </span>
            <p className="text-lg sm:text-2xl font-bold tracking-tight text-white leading-snug">
              &ldquo;We do not approach construction as merely putting materials together. We believe in understanding the engineering, planning the process and executing every stage with purpose.&rdquo;
            </p>
            <div className="text-xs text-slate-400 font-mono pt-2">
              — Iwuala Onyedikachukwu Micheal (NnejiAkolam), Founder
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
