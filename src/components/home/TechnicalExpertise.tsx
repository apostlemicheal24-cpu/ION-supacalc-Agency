import React from 'react';
import { TechnicalSkill } from '../../types';
import { Cpu, Terminal, Layers, Box, Check, CheckSquare } from 'lucide-react';

interface TechnicalExpertiseProps {
  skills: TechnicalSkill[];
}

export const TechnicalExpertise: React.FC<TechnicalExpertiseProps> = ({ skills }) => {
  const softwareSkills = skills.filter((s) => s.category === 'Software');
  const disciplineSkills = skills.filter((s) => s.category === 'Engineering Discipline');

  return (
    <section id="expertise" className="py-12 lg:py-16 bg-[#0B1E36] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0072CE]">
            <span className="w-6 h-0.5 bg-[#F36F21]" />
            <span>Engineering Capabilities & Computation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Our Technical Expertise & Software
          </h2>
          <div className="w-16 h-1 bg-[#0072CE] mt-4 mb-4" />
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            We employ modern industry-standard structural computational suites and proven civil engineering methodologies. Our focus is technical accuracy, structural code compliance, and constructible detailing.
          </p>
        </div>

        {/* 2-Column Split: Software Suites & Engineering Disciplines */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Software Suites (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white pb-3 border-b border-white/10">
              <Cpu className="w-4 h-4 text-[#F36F21]" />
              <span>Core Computational Software</span>
            </div>

            <div className="space-y-4">
              {softwareSkills.map((tool) => (
                <div
                  key={tool.id}
                  className="p-5 bg-white/[0.04] backdrop-blur-sm rounded-xl border border-white/10 hover:border-[#0072CE]/80 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#0072CE]/20 text-sky-400 flex items-center justify-center font-mono font-bold text-xs border border-[#0072CE]/40">
                        {tool.name.slice(0, 2).toUpperCase()}
                      </div>
                      <h3 className="font-bold text-base text-white">
                        {tool.name}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 bg-black/40 px-2.5 py-1 rounded border border-white/10">
                      Engineering Tool
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2 pl-12">
                    {tool.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-white/[0.02] rounded-xl border border-white/10 text-xs text-slate-400 flex items-start gap-2.5">
              <Terminal className="w-4 h-4 text-[#0072CE] shrink-0 mt-0.5" />
              <span>
                All computational modeling results undergo independent manual structural equilibrium and code-check verification before issuing drawings.
              </span>
            </div>
          </div>

          {/* Technical Engineering Disciplines (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white pb-3 border-b border-white/10">
              <Layers className="w-4 h-4 text-[#0072CE]" />
              <span>Technical Engineering Competencies</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {disciplineSkills.map((disc) => (
                <div
                  key={disc.id}
                  className="p-4 bg-white/[0.04] rounded-xl border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded bg-emerald-950/80 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-800/50">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white">
                        {disc.name}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-normal">
                        {disc.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Code Compliance Callout */}
            <div className="mt-6 p-5 bg-gradient-to-r from-[#0072CE]/15 to-white/[0.02] rounded-xl border border-[#0072CE]/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300 mb-2 flex items-center gap-2">
                <Box className="w-4 h-4 text-[#F36F21]" />
                <span>Applicable Design Codes & Standards</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Calculations and structural member sizing adhere to Nigerian Building Codes, British Standards (BS 8110 for reinforced concrete, BS 5950 for structural steel), and Eurocodes (EC2, EC3, EC7).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
