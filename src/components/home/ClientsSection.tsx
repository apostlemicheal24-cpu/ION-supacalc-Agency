import React from 'react';
import {
  Home,
  Building,
  Landmark,
  HeartHandshake,
  Briefcase,
  HardHat,
  TrendingUp,
  Factory,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

interface ClientsSectionProps {
  onRequestQuote: () => void;
  onContactClick: () => void;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({
  onRequestQuote,
  onContactClick,
}) => {
  const clientCategories = [
    { name: 'Private Property Owners', icon: Home, desc: 'Bespoke residential duplexes, villas, and personal development projects.' },
    { name: 'Real Estate Developers', icon: Building, desc: 'Multi-unit residential estates, mixed-use complexes, and commercial arcades.' },
    { name: 'Government Ministries & Agencies', icon: Landmark, desc: 'Public civil works, highways, bridges, retaining walls, and transport terminals.' },
    { name: 'Non-Governmental Organizations', icon: HeartHandshake, desc: 'Community infrastructure, rural water schemes, and humanitarian civil facilities.' },
    { name: 'Corporate Organizations', icon: Briefcase, desc: 'Headquarter offices, retail branch developments, and corporate physical assets.' },
    { name: 'Construction Contractors', icon: HardHat, desc: 'Subcontracted structural calculations, BBS preparation, and site QA/QC supervision.' },
    { name: 'Property Investors', icon: TrendingUp, desc: 'Structural feasibility assessments, condition surveys, and value engineering.' },
    { name: 'Industrial Organizations', icon: Factory, desc: 'Warehouses, heavy equipment machine bases, factories, and silo foundations.' },
    { name: 'Institutional Developers', icon: GraduationCap, desc: 'Educational campuses, healthcare clinics, religious auditoriums, and community centers.' },
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0072CE]">
            <span className="w-6 h-0.5 bg-[#F36F21]" />
            <span>Target Sectors & Partnerships</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Our Clients & Project Partners
          </h2>
          <div className="w-16 h-1 bg-[#0072CE] mt-4 mb-4" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We partner with diverse clients across Nigeria, providing customized engineering rigor regardless of project scale.
          </p>
        </div>

        {/* 9 Client Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientCategories.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-white rounded-xl border border-slate-200/90 hover:border-[#0072CE]/60 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0072CE] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-1.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prompt Call-to-action Banner */}
        <div className="mt-16 p-8 lg:p-12 bg-white rounded-2xl border-2 border-[#0072CE]/20 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F36F21]">
              Start Your Project
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Have a project in mind? Let&apos;s discuss how we can help bring your vision to reality.
            </h3>
            <p className="text-sm text-slate-600">
              Get in touch for structural consultations, project feasibility reviews, or on-site supervision requests.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={onRequestQuote}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005fb0] active:bg-[#004a94] rounded-lg shadow-sm transition-all duration-200 whitespace-nowrap"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onContactClick}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
