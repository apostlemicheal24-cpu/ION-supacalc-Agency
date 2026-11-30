import React, { useState } from 'react';
import { FounderProfile } from '../../types';
import { Award, GraduationCap, CheckCircle2, Mail, Phone, ArrowRight, BookOpen, MessageCircle, HardHat } from 'lucide-react';

interface FounderSectionProps {
  founder: FounderProfile;
  onContactClick: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({
  founder,
  onContactClick,
}) => {
  const [showFullProfile, setShowFullProfile] = useState(false);

  const handleHireMeWhatsApp = () => {
    const message = encodeURIComponent(
      'Hello Engr. Micheal (Iwuala Onyedikachukwu Micheal - NnejiAkolam),\n\nI reviewed your portfolio with ION SupaCalc Structures & Construction Ltd and would like to HIRE YOU as our structural engineer / consultant for our building / civil construction project.'
    );
    window.open(`https://wa.me/2348108900413?text=${message}`, '_blank');
  };

  return (
    <section id="founder" className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1E40AF]">
            <span className="w-6 h-0.5 bg-[#EA580C]" />
            <span>Leadership & Principal Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Founder&apos;s Profile
          </h2>
          <div className="w-16 h-1 bg-[#1E40AF] mt-4 mb-2" />
        </div>

        {/* Profile Card Layout */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left Portrait Column (5 cols) */}
            <div className="lg:col-span-5 bg-slate-100 relative min-h-[380px] lg:min-h-full flex flex-col items-center justify-center p-6 space-y-4">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-xl overflow-hidden shadow-md border-4 border-white bg-slate-200">
                <img
                  src={founder.photoUrl}
                  alt={founder.displayName}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/assets/images/founder_micheal_new.jpg';
                  }}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                    Structural Engineer
                  </div>
                  <div className="text-lg font-bold">
                    {founder.name}
                  </div>
                  <div className="text-xs text-slate-200">
                    ATBU Bauchi Alumnus
                  </div>
                </div>
              </div>

              {/* Authentic On-Site Engineering Photo Spotlight */}
              <div className="w-full max-w-sm bg-white rounded-xl p-3 border border-slate-200/90 shadow-xs flex items-center gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-slate-200">
                  <img
                    src="/assets/aistudio/IMG_20260506_122703_183_aac41891.jpg"
                    alt="Engr. Micheal inspecting slab rebar before casting"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#EA580C] flex items-center gap-1">
                    <HardHat className="w-3 h-3" />
                    <span>Site Engineering Lead</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-800 line-clamp-1 mt-0.5">
                    Pre-Pour Slab Rebar Inspection
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Federal Poly Bauchi &amp; Projects
                  </div>
                </div>
              </div>
            </div>

            {/* Right Information & Bio Column (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-block px-3 py-1 bg-blue-50 text-[#0072CE] text-xs font-bold uppercase tracking-wider rounded-md mb-3 border border-blue-100">
                  {founder.title}
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {founder.displayName}
                </h3>

                <p className="text-sm font-semibold text-[#F36F21] mt-1.5 mb-6 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>{founder.qualifications}</span>
                </p>

                {/* Biography Prose */}
                <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
                  <p>{founder.biography}</p>
                </div>

                {/* Verified Professional Credentials */}
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#0072CE]" />
                    <span>Verified Professional Credentials</span>
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {founder.credentials.map((cred, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="font-medium">{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Professional Interests */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#F36F21]" />
                    <span>Professional Specializations</span>
                  </h4>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-700 font-medium">
                    {founder.interests.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-slate-50 text-slate-800 rounded-md border border-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons with HIRE ME (WhatsApp: 08108900413) */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <button
                  onClick={handleHireMeWhatsApp}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-lg shadow-sm transition-all duration-200 hover:scale-[1.02] ring-2 ring-emerald-400/40"
                  title="Hire Engr. Micheal immediately on WhatsApp (08108900413)"
                >
                  <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                  <span>Hire Me on WhatsApp</span>
                </button>

                <button
                  onClick={onContactClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005fb0] active:bg-[#004a94] rounded-lg shadow-sm transition-all duration-200"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact the Founder</span>
                </button>

                <button
                  onClick={() => setShowFullProfile(!showFullProfile)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <span>{showFullProfile ? 'Hide Profile Details' : 'View Full Profile Details'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform ${showFullProfile ? 'rotate-90' : ''}`} />
                </button>
              </div>

              {/* Expanded details if toggled */}
              {showFullProfile && (
                <div className="mt-6 p-5 bg-blue-50/60 rounded-xl border border-blue-200 text-xs text-slate-700 space-y-3 animate-in fade-in duration-200">
                  <div className="font-bold text-slate-900 text-sm">
                    Academic Background & Vision Statement
                  </div>
                  <p>
                    Graduated from Abubakar Tafawa Balewa University (ATBU), Bauchi, renowned for rigorous engineering discipline in Northern Nigeria. Specializing in computational structural mechanics, Iwuala Onyedikachukwu Micheal has championed structural calculation integrity across multi-story buildings and infrastructure developments.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-slate-800">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#1E40AF]" />
                      <span>{founder.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{founder.phone}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
