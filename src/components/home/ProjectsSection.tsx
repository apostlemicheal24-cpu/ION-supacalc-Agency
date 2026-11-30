import React, { useState, useMemo } from 'react';
import { Project, ProjectCategory, ProjectStatus } from '../../types';
import { MapPin, ArrowRight, Eye, Calendar, Filter } from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onRequestQuote: () => void;
}

const ALL_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Commercial Buildings',
  'Residential Buildings',
  'Bridges',
  'Roads and Highways',
  'High-Rise Structures',
  'Foundation Projects',
  'Construction and Site Supervision',
  'Industrial and Commercial Facilities',
  'Structural Design and Analysis',
  'Retaining Walls',
  'Railway Infrastructure',
  'Airport Infrastructure',
  'Seaport Infrastructure',
];

const ALL_STATUSES: ('All' | ProjectStatus)[] = [
  'All',
  'Completed',
  'Ongoing',
  'Proposed Design',
  'Conceptual Design',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
  onRequestQuote,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatus>('All');

  // Filter published projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (!p.isPublished) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedStatus !== 'All' && p.status !== selectedStatus) return false;
      return true;
    });
  }, [projects, selectedCategory, selectedStatus]);

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Ongoing':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Proposed Design':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Conceptual Design':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <section id="projects" className="py-12 lg:py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1E40AF]">
              <span className="w-6 h-0.5 bg-[#EA580C]" />
              <span>Engineering Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
              Projects & Engineering Showcase
            </h2>
            <div className="w-16 h-1 bg-[#1E40AF] mt-4 mb-3" />
            <p className="text-slate-600 text-sm sm:text-base">
              Explore our structural designs, highway infrastructure, foundation works, and ongoing civil engineering developments across Nigeria.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-mono">
              Showing {filteredProjects.length} of {projects.filter((p) => p.isPublished).length} projects
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="space-y-4 mb-10">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg text-xs shrink-0">
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Status Sub-Filters */}
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="flex items-center gap-1 font-medium text-slate-500">
              <Filter className="w-3.5 h-3.5" />
              <span>Status:</span>
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {ALL_STATUSES.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`px-2.5 py-1 rounded text-xs transition-colors ${
                    selectedStatus === st
                      ? 'bg-[#1E40AF] text-white font-medium'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 p-8">
            <p className="text-slate-600 font-medium text-base">
              No projects found matching the selected filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1E40AF] bg-white border border-slate-200 rounded-lg hover:bg-blue-50"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl border border-slate-200/90 hover:border-blue-400 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Fallback */}
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback image handling
                        (e.target as HTMLImageElement).src =
                          '/src/assets/images/hero_construction_engineering_1793804770921.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                    {/* Status Badge in corner */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-white border border-white/20 shadow-sm flex items-center gap-1.5 font-mono">
                        <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'Completed' ? 'bg-emerald-400' : project.status === 'Ongoing' ? 'bg-blue-400' : 'bg-amber-400'}`} />
                        <span>{project.status}</span>
                      </span>
                    </div>

                    {/* Category Label at bottom of image */}
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <div className="text-[10px] font-bold tracking-widest uppercase text-blue-300 font-mono">
                        {project.category}
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                      <MapPin className="w-3.5 h-3.5 text-[#F36F21] shrink-0" />
                      <span className="line-clamp-1 font-medium">{project.location}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0072CE] transition-colors line-clamp-1 tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 mt-2.5 line-clamp-3 leading-relaxed font-normal">
                      {project.shortDescription}
                    </p>

                    {/* Meta specs */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{project.completionDate || '2026'}</span>
                      </div>
                      <span className="text-slate-300">·</span>
                      <span>{project.images.length} Visual Asset{project.images.length > 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>

                {/* View Project Button */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="w-full py-2.5 px-4 bg-slate-900 group-hover:bg-[#0072CE] text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Technical Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Portfolio CTA Strip */}
        <div className="mt-16 p-8 bg-slate-900 text-white rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800">
          <div>
            <h3 className="text-xl font-bold tracking-tight">
              Looking for tailored structural design or site supervision?
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              From residential duplexes to heavy infrastructure, we provide technical calculations, detailing, and certification.
            </p>
          </div>
          <button
            onClick={onRequestQuote}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-900 bg-white hover:bg-slate-100 rounded-lg shadow-sm whitespace-nowrap transition-colors"
          >
            Request Engineering Quote
          </button>
        </div>
      </div>
    </section>
  );
};
