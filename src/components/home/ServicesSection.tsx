import React from 'react';
import { ServiceItem } from '../../types';
import {
  Building2,
  Compass,
  HardHat,
  Layers,
  CalendarCheck,
  Calculator,
  Anchor,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
  onRequestQuote: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
  onRequestQuote,
}) => {
  // Map icon strings to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Building2':
        return <Building2 className="w-6 h-6" />;
      case 'Compass':
        return <Compass className="w-6 h-6" />;
      case 'HardHat':
        return <HardHat className="w-6 h-6" />;
      case 'Layers':
        return <Layers className="w-6 h-6" />;
      case 'CalendarCheck':
        return <CalendarCheck className="w-6 h-6" />;
      case 'Calculator':
        return <Calculator className="w-6 h-6" />;
      case 'Anchor':
        return <Anchor className="w-6 h-6" />;
      default:
        return <Building2 className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-12 lg:py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0072CE]">
              <span className="w-6 h-0.5 bg-[#F36F21]" />
              <span>Core Disciplines</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
              Our Professional Services
            </h2>
            <div className="w-16 h-1 bg-[#0072CE] mt-4 mb-3" />
            <p className="text-slate-600 text-sm sm:text-base">
              Comprehensive civil engineering, structural analysis, architectural coordination, and construction supervision services engineered to meet rigorous Nigerian and international building standards.
            </p>
          </div>

          <button
            onClick={onRequestQuote}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005bb5] rounded-lg shadow-sm transition-colors whitespace-nowrap"
          >
            <span>Request Service Proposal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="group bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200/80 hover:border-blue-400/80 p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                {/* Header with Editorial Number & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white transition-all duration-200 flex items-center justify-center shadow-xs">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-extrabold text-slate-400 font-mono tracking-widest">
                    0{idx + 1}.
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2.5 group-hover:text-[#0072CE] transition-colors leading-snug">
                  {service.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                  {service.shortDescription}
                </p>

                {/* Key Features List Preview */}
                <div className="space-y-2.5 mb-6 pt-4 border-t border-slate-200/60">
                  {service.features.slice(0, 4).map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0072CE] shrink-0 mt-0.5" />
                      <span className="line-clamp-1 font-medium">{feature}</span>
                    </div>
                  ))}
                  {service.features.length > 4 && (
                    <span className="text-[11px] text-slate-400 font-mono block pl-5 pt-0.5">
                      +{service.features.length - 4} additional technical specifications
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer Action */}
              <button
                onClick={() => onSelectService(service)}
                className="w-full mt-2 py-2.5 px-4 bg-white group-hover:bg-[#0072CE] group-hover:text-white border border-slate-200 group-hover:border-[#0072CE] text-[#0072CE] rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-2xs"
              >
                <span>View Specifications & Scope</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
