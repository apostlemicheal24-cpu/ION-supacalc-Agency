import React from 'react';
import { CompanyInformation, Project, SitePage, TechnicalSkill } from '../../types';
import {
  ArrowRight,
  Cpu,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';

interface HomeOverviewProps {
  projects: Project[];
  skills: TechnicalSkill[];
  company: CompanyInformation;
  onSelectProject: (project: Project) => void;
  onNavigatePage: (page: SitePage) => void;
  onRequestQuote: () => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({
  projects,
  skills,
  company,
  onSelectProject,
  onNavigatePage,
  onRequestQuote,
}) => {
  const featuredProjects = projects
    .filter((p) => p.isPublished)
    .slice(0, 3);

  const softwareTools = skills
    .filter((s) => s.category === 'Software')
    .slice(0, 4);

  const handleHireMeWhatsApp = () => {
    const message = encodeURIComponent(
      'Hello Engr. Micheal (ION SupaCalc Structures & Construction Ltd),\n\nI would like to hire you for a structural engineering / construction project.'
    );
    window.open(`https://wa.me/2348108900413?text=${message}`, '_blank');
  };

  return (
    <>
      {/* 1. COMPACT PROJECTS SHOWCASE */}
      <section id="projects" className="py-8 sm:py-10 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0072CE]">
                Portfolio
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#072147] tracking-tight mt-0.5">
                Selected Projects
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigatePage('projects')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0072CE] hover:text-[#072147] transition-colors cursor-pointer shrink-0"
            >
              <span>All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group bg-white rounded-xl border border-slate-200/90 hover:border-[#0072CE]/70 overflow-hidden transition-all duration-200 hover:shadow-md cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        '/src/assets/images/hero_construction_engineering_1793804770921.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                    <span className="text-[#0072CE] font-semibold uppercase">
                      {project.status}
                    </span>
                    <span>·</span>
                    <span className="truncate">{project.location}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0072CE] transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. COMPACT TECHNICAL EXPERTISE HIGHLIGHT */}
      <section id="expertise" className="py-8 sm:py-10 bg-[#0B1E36] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                Our Expertise
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white tracking-tight">
                Engineering Precision &amp; Standards
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Designed and detailed to BS 8110, Eurocodes, and the Nigerian National Building Code.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage('expertise')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0072CE] hover:bg-[#005bb5] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Full Expertise</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('services')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  <span>Our Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {softwareTools.map((tool) => (
                <div
                  key={tool.id}
                  className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10"
                >
                  <Cpu className="w-4 h-4 text-[#F36F21] mb-2" />
                  <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {tool.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPACT CONTACT US STRIP */}
      <section id="contact" className="py-8 sm:py-10 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0072CE]">
                Contact Us
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#072147] tracking-tight">
                Ready for structural calculations, CAD drawings, or site supervision?
              </h2>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  {company.phones.join(' | ')}
                </span>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=ionsupacalc@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0072CE] underline decoration-slate-300"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0072CE]" />
                  <span>ionsupacalc@gmail.com</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F36F21]" />
                  <span>{company.officeAddress}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleHireMeWhatsApp}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                <span>Hire Me</span>
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#072147] hover:bg-[#0072CE] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Get Quote</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigatePage('contact')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 hover:border-[#0072CE] text-slate-700 hover:text-[#0072CE] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Contact Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
