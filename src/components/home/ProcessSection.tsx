import React from 'react';
import { MessageSquare, FileText, SearchCheck, HardHat, Award } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Consultation',
      desc: "We understand the client's objectives, requirements, budget, site conditions, and project expectations.",
      icon: MessageSquare,
    },
    {
      num: '02',
      title: 'Planning and Design',
      desc: 'We develop appropriate engineering concepts, finite element models, structural calculations, and project blueprints.',
      icon: FileText,
    },
    {
      num: '03',
      title: 'Technical Review',
      desc: 'We review design information, code compliance, technical specifications, material performance, and construction logistics.',
      icon: SearchCheck,
    },
    {
      num: '04',
      title: 'Execution and Supervision',
      desc: 'We coordinate and supervise site construction activities in strict accordance with approved engineering drawings and specifications.',
      icon: HardHat,
    },
    {
      num: '05',
      title: 'Quality and Delivery',
      desc: 'We emphasize rigorous quality control, bar schedule verification, professional accountability, and responsible project handover.',
      icon: Award,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0072CE]">
            <span className="w-6 h-0.5 bg-[#F36F21]" />
            <span>Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Our Working Process
          </h2>
          <div className="w-16 h-1 bg-[#0072CE] mt-4 mb-3" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From preliminary brief to final commissioning, our five-stage engineering delivery framework ensures complete transparency, technical accuracy, and structural safety.
          </p>
        </div>

        {/* 5-Stage Stepper Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative bg-white rounded-xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-[#0072CE]/60 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xl font-extrabold text-[#0072CE]">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0072CE] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <span>Phase {idx + 1} of 5</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
