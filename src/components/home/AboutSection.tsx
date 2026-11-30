import React from 'react';
import { CompanyInformation } from '../../types';
import { Target, Compass, Shield, CheckCircle2 } from 'lucide-react';

interface AboutSectionProps {
  company: CompanyInformation;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ company }) => {
  return (
    <section id="about" className="py-12 lg:py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0072CE] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F36F21]" />
            <span>Corporate Profile &amp; Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-4.5xl font-extrabold text-slate-900 tracking-tight mt-2.5 leading-tight">
            Engineering Integrity. Structural Excellence.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3 max-w-2xl font-normal">
            ION SupaCalc Structures &amp; Construction Ltd unites advanced structural computational modeling with practical site construction realities across Nigeria.
          </p>
        </div>

        {/* Company Description Two-Column Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed text-sm sm:text-base">
            <p className="font-medium text-slate-900 text-base sm:text-lg leading-relaxed">
              {company.aboutText}
            </p>
            <p className="text-slate-600 font-normal">
              At ION SupaCalc Structures &amp; Construction Ltd, we firmly believe that structural engineering is not an afterthought—it is the foundational science upon which safety, architectural aesthetics, and durability depend. Our team unites analytical structural modeling with practical site construction realities.
            </p>
            <div className="p-5 bg-slate-50/80 rounded-xl border border-slate-200/90 shadow-2xs">
              <blockquote className="text-slate-800 italic text-sm sm:text-base font-medium leading-relaxed">
                &ldquo;We do not approach construction as merely putting materials together. We believe in understanding the engineering, planning the process and executing every stage with purpose.&rdquo;
              </blockquote>
            </div>

            {/* Official Brand Identity Card */}
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white p-3 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-48 aspect-[16/9] rounded-lg overflow-hidden shrink-0 border border-slate-100">
                <img
                  src="/assets/aistudio/file_00000000aa3071fd9e25a93ed9726e62_22a71e44.png"
                  alt="ION SupaCalc Official Branding"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-xs space-y-1">
                <div className="font-bold text-[#0B1E36] uppercase tracking-wide">
                  Corporate Visual Identity Standard
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  Engineered with distinction: High-rise structural modeling, cable-stayed bridge infrastructure, and precision geotechnical execution.
                </p>
                <div className="text-[10px] font-bold text-[#0072CE] uppercase tracking-wider pt-0.5">
                  Abuja &amp; Bauchi, Nigeria
                </div>
              </div>
            </div>
          </div>

          {/* Vision & Mission Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Vision */}
            <div className="p-6 bg-slate-50/70 rounded-xl border border-slate-200/90 hover:border-blue-400 transition-colors shadow-2xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0072CE] flex items-center justify-center border border-blue-100">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  Our Vision
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {company.vision}
              </p>
            </div>

            {/* Mission */}
            <div className="p-6 bg-slate-50/70 rounded-xl border border-slate-200/90 hover:border-blue-400 transition-colors shadow-2xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#F36F21] flex items-center justify-center border border-orange-100">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  Our Mission
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {company.mission}
              </p>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mt-16 pt-14 border-t border-slate-100">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0072CE]">
              Operating Principles
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Our Core Values
            </h3>
            <p className="text-sm text-slate-600 mt-2 font-normal">
              The foundational principles guiding every structural calculation, engineering drawing, and construction site inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {company.coreValues.map((val, idx) => (
              <div
                key={idx}
                className="p-5 bg-white rounded-xl border border-slate-200/90 hover:border-blue-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0072CE] shrink-0" />
                    <h4 className="font-bold text-slate-900 text-base tracking-tight">
                      {val.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Safety Commitment Highlight Card */}
            <div className="p-5 bg-gradient-to-br from-[#0B1E36] to-[#0F2D54] text-white rounded-xl border border-slate-700/80 flex flex-col justify-center shadow-sm">
              <div className="flex items-center gap-2 mb-2 text-[#F36F21]">
                <Shield className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Zero Compromise</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-normal">
                Safety and structural resilience take precedence on all assignments across Nigeria.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
