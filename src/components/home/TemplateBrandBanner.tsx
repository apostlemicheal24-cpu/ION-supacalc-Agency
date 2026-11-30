import React from 'react';
import { Mail, Phone, MapPin, Shield, Award, Clock, Users } from 'lucide-react';

interface TemplateBrandBannerProps {
  onRequestQuote: () => void;
  onExploreServices: () => void;
}

export const TemplateBrandBanner: React.FC<TemplateBrandBannerProps> = ({
  onRequestQuote,
  onExploreServices,
}) => {
  // Custom exact SVG icons matching the official template graphic:
  const StructuralAnalysisIcon = () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 text-[#0072CE]">
      {/* Outer frame */}
      <rect x="6" y="6" width="36" height="36" rx="2" stroke="#0072CE" strokeWidth="2.5" />
      {/* Structural Cross Bracing */}
      <line x1="6" y1="6" x2="42" y2="42" stroke="#0072CE" strokeWidth="2" strokeDasharray="3 3" />
      <line x1="42" y1="6" x2="6" y2="42" stroke="#0072CE" strokeWidth="2" strokeDasharray="3 3" />
      {/* Cross grid lines */}
      <line x1="24" y1="6" x2="24" y2="42" stroke="#0072CE" strokeWidth="2" />
      <line x1="6" y1="24" x2="42" y2="24" stroke="#0072CE" strokeWidth="2" />
      {/* Finite Element Nodes */}
      <circle cx="6" cy="6" r="3" fill="#0B1E36" />
      <circle cx="24" cy="6" r="3" fill="#0B1E36" />
      <circle cx="42" cy="6" r="3" fill="#0B1E36" />
      <circle cx="6" cy="24" r="3" fill="#0B1E36" />
      <circle cx="24" cy="24" r="3.5" fill="#F36F21" />
      <circle cx="42" cy="24" r="3" fill="#0B1E36" />
      <circle cx="6" cy="42" r="3" fill="#0B1E36" />
      <circle cx="24" cy="42" r="3" fill="#0B1E36" />
      <circle cx="42" cy="42" r="3" fill="#0B1E36" />
    </svg>
  );

  const SiteSupervisionIcon = () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      {/* Safety Hardhat (Orange) */}
      <path
        d="M12 20 C12 12 36 12 36 20 L38 21 C39 21.5 40 22 40 23 L8 23 C8 22 9 21.5 10 21 Z"
        fill="#F36F21"
      />
      {/* Hardhat rib */}
      <path d="M22 13 L26 13 L26 21 L22 21 Z" fill="#D95713" />
      {/* Engineer Body / Head (Navy) */}
      <circle cx="24" cy="26" r="4" fill="#0B1E36" />
      <path
        d="M14 42 C14 34 34 34 34 42 Z"
        fill="#0B1E36"
      />
      {/* Necktie & Collar (White & Orange) */}
      <polygon points="24,34 26,38 24,42 22,38" fill="#F36F21" />
      <polygon points="22,34 24,37 23,34" fill="#FFFFFF" />
      <polygon points="26,34 24,37 25,34" fill="#FFFFFF" />
    </svg>
  );

  const FoundationSettingOutIcon = () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      {/* Theodolite Optical Instrument head */}
      <circle cx="24" cy="14" r="4.5" stroke="#0B1E36" strokeWidth="2.5" fill="#FFFFFF" />
      <circle cx="24" cy="14" r="2" fill="#0072CE" />
      <line x1="17" y1="14" x2="31" y2="14" stroke="#0B1E36" strokeWidth="2.5" strokeLinecap="round" />
      {/* Base mounting leveling tribrach */}
      <rect x="20" y="19" width="8" height="4" rx="1" fill="#0B1E36" />
      {/* Tripod Stand Legs */}
      <line x1="24" y1="23" x2="11" y2="44" stroke="#0B1E36" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1="23" x2="24" y2="44" stroke="#0B1E36" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1="23" x2="37" y2="44" stroke="#0B1E36" strokeWidth="2.5" strokeLinecap="round" />
      {/* Tripod brace spread */}
      <line x1="17" y1="34" x2="31" y2="34" stroke="#F36F21" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  const EngineeringConsultancyIcon = () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      {/* Desktop Computer Monitor in Orange Frame */}
      <rect x="8" y="8" width="32" height="24" rx="2" stroke="#F36F21" strokeWidth="2.5" fill="#FFFFFF" />
      {/* CAD Frame Graphic inside screen */}
      <polygon points="14,24 20,14 34,18 28,28" stroke="#0B1E36" strokeWidth="1.5" fill="#F0F7FF" />
      <line x1="20" y1="14" x2="28" y2="28" stroke="#0072CE" strokeWidth="1.5" />
      <line x1="14" y1="24" x2="34" y2="18" stroke="#0072CE" strokeWidth="1.5" />
      {/* Monitor Stand */}
      <path d="M22 32 L22 38 M18 38 L30 38" stroke="#F36F21" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );

  const ConstructionManagementIcon = () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      {/* Clipboard */}
      <rect x="10" y="10" width="22" height="32" rx="2" stroke="#0B1E36" strokeWidth="2" fill="#FFFFFF" />
      {/* Clip top */}
      <path d="M16 10 C16 8 26 8 26 10" stroke="#0B1E36" strokeWidth="2" fill="#E2E8F0" />
      {/* Checklist items */}
      <line x1="14" y1="18" x2="18" y2="18" stroke="#0072CE" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="18" x2="28" y2="18" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="24" x2="18" y2="24" stroke="#0072CE" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="24" x2="28" y2="24" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="30" x2="18" y2="30" stroke="#0072CE" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="30" x2="28" y2="30" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />

      {/* Embedded Calculation Keypad / Calculator */}
      <rect x="25" y="22" width="17" height="22" rx="2" fill="#0B1E36" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="28" y="25" width="11" height="4" fill="#38BDF8" rx="0.5" />
      {/* Buttons */}
      <circle cx="29" cy="33" r="1.2" fill="#FFFFFF" />
      <circle cx="33.5" cy="33" r="1.2" fill="#FFFFFF" />
      <circle cx="38" cy="33" r="1.2" fill="#F36F21" />
      <circle cx="29" cy="38" r="1.2" fill="#FFFFFF" />
      <circle cx="33.5" cy="38" r="1.2" fill="#FFFFFF" />
      <circle cx="38" cy="38" r="1.2" fill="#F36F21" />
    </svg>
  );

  const iconicServices = [
    {
      title: 'STRUCTURAL ANALYSIS & DESIGN',
      icon: <StructuralAnalysisIcon />,
      desc: 'Finite element computational modeling & detailing',
    },
    {
      title: 'SITE SUPERVISION',
      icon: <SiteSupervisionIcon />,
      desc: 'Rigorous on-site quality assurance & structural inspection',
    },
    {
      title: 'FOUNDATION SETTING OUT',
      icon: <FoundationSettingOutIcon />,
      desc: 'High-precision total station surveying & geotechnical alignment',
    },
    {
      title: 'ENGINEERING CONSULTANCY',
      icon: <EngineeringConsultancyIcon />,
      desc: 'Expert technical advisory, peer reviews & compliance',
    },
    {
      title: 'CONSTRUCTION MANAGEMENT',
      icon: <ConstructionManagementIcon />,
      desc: 'BOQ, scheduling, material control & site leadership',
    },
  ];

  return (
    <section className="relative bg-white py-12 lg:py-16 border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split: Left Official Slogan & Headline | Right Template Hardhat Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-slate-100">
          {/* Left: Value Proposition */}
          <div className="lg:col-span-7 space-y-5">
            {/* Blue accent border with headline */}
            <div className="flex items-start gap-4">
              <div className="w-1.5 h-16 sm:h-20 bg-[#0072CE] rounded-full shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1E36] tracking-tight leading-tight">
                  YOUR RELIABLE PARTNER
                  <br />
                  <span className="text-[#0B1E36]">IN STRUCTURAL ENGINEERING &amp;</span>
                  <br />
                  <span className="text-[#0B1E36]">CONSTRUCTION </span>
                  <span className="text-[#F36F21]">SOLUTIONS.</span>
                </h2>
              </div>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed pl-5 sm:pl-6 max-w-2xl font-normal">
              From sophisticated computational structural analysis to precision site setting out and multi-story concrete casting, ION SupaCalc Structures &amp; Construction Ltd guarantees structural strength and professional excellence across Nigeria.
            </p>

            <div className="pl-5 sm:pl-6 flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005bb5] active:bg-[#004a94] rounded-lg shadow-sm transition-all duration-200"
              >
                <span>Request a Quote</span>
              </button>
              <button
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B1E36] hover:text-[#0072CE] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <span>Explore 7 Core Disciplines</span>
              </button>
            </div>
          </div>

          {/* Right: Authentic Template Graphic Showcase (Safety Hardhat + Construction Site) */}
          <div className="lg:col-span-5 relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-slate-200/90 bg-white">
              <img
                src="/assets/aistudio/file_00000000aa3071fd9e25a93ed9726e62_22a71e44.png"
                alt="ION SupaCalc Official Brand Billboard and Safety Hardhat Template"
                className="w-full h-auto object-cover object-center transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded text-[10px] font-bold text-[#0B1E36] shadow-sm uppercase tracking-wider font-mono">
                Official Brand Identity
              </div>
            </div>
          </div>
        </div>

        {/* 5 Iconic Information Cards */}
        <div className="pt-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0072CE]">
              Core Engineering Capabilities
            </span>
            <h3 className="text-2xl font-extrabold text-[#0B1E36] tracking-tight mt-1">
              Every Iconic Discipline at a Glance
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
            {iconicServices.map((service, idx) => (
              <div
                key={idx}
                className="bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-[#0072CE] p-5 flex flex-col items-center text-center transition-all duration-300 hover:shadow-md group"
              >
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-xl bg-white group-hover:bg-blue-50 border border-slate-200/80 group-hover:border-blue-200 flex items-center justify-center mb-3 transition-colors shadow-xs">
                  {service.icon}
                </div>

                {/* Title */}
                <h4 className="text-xs font-extrabold text-[#0B1E36] group-hover:text-[#0072CE] uppercase tracking-wide leading-snug transition-colors">
                  {service.title}
                </h4>

                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed line-clamp-2">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Contact Strip matching template info */}
        <div className="mt-12 p-4 sm:p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          {/* Email */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-9 h-9 rounded-full bg-[#0072CE] text-white flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">Official Inquiries (Gmail)</div>
              <div className="flex flex-col gap-0.5">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=ionsupacalc@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0B1E36] hover:text-[#0072CE] transition-colors flex items-center gap-1.5"
                  title="Compose message to ionsupacalc@gmail.com in Gmail"
                >
                  <span className="text-[10px] font-extrabold uppercase bg-blue-100 text-[#0072CE] px-1 py-0.2 rounded">Main</span>
                  <span className="underline decoration-slate-300 hover:decoration-[#0072CE]">ionsupacalc@gmail.com</span>
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=ionsupacalc24@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-600 hover:text-[#0072CE] transition-colors flex items-center gap-1.5"
                  title="Compose message to ionsupacalc24@gmail.com in Gmail"
                >
                  <span className="text-[10px] font-bold text-slate-400">2nd:</span>
                  <span className="underline decoration-slate-300 hover:decoration-[#0072CE]">ionsupacalc24@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-slate-200" />

          {/* Phones */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-9 h-9 rounded-full bg-[#0B1E36] text-white flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">Call / WhatsApp</div>
              <div className="font-bold text-[#0B1E36] font-mono flex items-center gap-2">
                <a href="tel:08108900413" className="hover:text-[#0072CE]">08108900413</a>
                <span>·</span>
                <a href="tel:08106652840" className="hover:text-[#0072CE]">08106652840</a>
              </div>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-slate-200" />

          {/* Locations */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-9 h-9 rounded-full bg-[#F36F21] text-white flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">Operational Centers</div>
              <div className="font-bold text-[#0B1E36]">
                Abuja &amp; Bauchi, Nigeria.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner Ribbon with 4 Pillars matching template */}
        <div className="mt-8 rounded-xl overflow-hidden shadow-md">
          <div className="bg-gradient-to-r from-[#0B1E36] via-[#0D284C] to-[#F36F21] p-4 sm:p-5 text-white flex flex-wrap items-center justify-around gap-4 text-xs font-extrabold uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-white" />
              <span>SAFETY</span>
            </div>

            <span className="hidden sm:inline text-white/30 font-normal">|</span>

            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-white" />
              <span>QUALITY</span>
            </div>

            <span className="hidden sm:inline text-white/30 font-normal">|</span>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-white" />
              <span>TIMELY DELIVERY</span>
            </div>

            <span className="hidden sm:inline text-white/30 font-normal">|</span>

            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-white" />
              <span>CLIENT SATISFACTION</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
