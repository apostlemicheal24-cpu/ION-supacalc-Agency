import React from 'react';
import { Project, ContactEnquiry } from '../types';
import {
  Building2,
  CheckCircle,
  Clock,
  FileCode2,
  MessageSquare,
  ArrowUpRight,
  Plus,
  Calendar,
  MapPin,
} from 'lucide-react';

interface AdminOverviewProps {
  projects: Project[];
  enquiries: ContactEnquiry[];
  onNavigateTab: (tab: string) => void;
  onNewProject: () => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  projects,
  enquiries,
  onNavigateTab,
  onNewProject,
}) => {
  const totalProjects = projects.length;
  const completedProjects = projects.filter((p) => p.status === 'Completed').length;
  const ongoingProjects = projects.filter((p) => p.status === 'Ongoing').length;
  const proposedProjects = projects.filter(
    (p) => p.status === 'Proposed Design' || p.status === 'Conceptual Design'
  ).length;

  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="space-y-8">
      {/* Top Banner & Quick Add */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time management overview for ION SupaCalc Structures & Construction Ltd
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('enquiries')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#1E40AF]" />
            <span>Enquiries ({newEnquiries} new)</span>
          </button>

          <button
            onClick={onNewProject}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#1E40AF] hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total Projects */}
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Projects
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1E40AF] flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900 font-mono">
              {totalProjects}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Active in portfolio system
            </div>
          </div>
        </div>

        {/* Completed Projects */}
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Completed
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-emerald-600 font-mono">
              {completedProjects}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Constructed & delivered
            </div>
          </div>
        </div>

        {/* Ongoing Projects */}
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Ongoing
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-amber-600 font-mono">
              {ongoingProjects}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              In design or site supervision
            </div>
          </div>
        </div>

        {/* Proposed & Conceptual */}
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Proposed & Conceptual
            </span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <FileCode2 className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-purple-600 font-mono">
              {proposedProjects}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Design proposals & concepts
            </div>
          </div>
        </div>
      </div>

      {/* Two-Column Breakdown: Recent Enquiries & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Client Enquiries (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Recent Client Enquiries
              </h2>
              <span className="text-[11px] text-slate-500">
                Incoming requests from website contact form
              </span>
            </div>
            <button
              onClick={() => onNavigateTab('enquiries')}
              className="text-xs font-semibold text-[#1E40AF] hover:text-blue-700 flex items-center gap-1"
            >
              <span>View All ({totalEnquiries})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {enquiries.slice(0, 4).map((enq) => (
              <div
                key={enq.id}
                className="p-4 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">
                      {enq.fullName}
                    </span>
                    {enq.status === 'new' && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-[#1E40AF]">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-600 line-clamp-1">
                    {enq.projectCategory} · {enq.projectLocation}
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {enq.projectDescription}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-[11px] font-mono text-slate-400">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </div>
                  <button
                    onClick={() => onNavigateTab('enquiries')}
                    className="mt-2 text-[11px] font-semibold text-[#1E40AF] hover:underline"
                  >
                    Open Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Uploaded / Managed Projects (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Recent Projects
              </h2>
              <span className="text-[11px] text-slate-500">
                Latest portfolio additions
              </span>
            </div>
            <button
              onClick={() => onNavigateTab('projects')}
              className="text-xs font-semibold text-[#1E40AF] hover:text-blue-700 flex items-center gap-1"
            >
              <span>Manage ({totalProjects})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {projects.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                className="p-4 hover:bg-slate-50/80 transition-colors flex items-center gap-3"
              >
                <div className="w-14 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                  <img
                    src={proj.thumbnail}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        '/src/assets/images/hero_construction_engineering_1793804770921.jpg';
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-slate-900 truncate">
                    {proj.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                    <span className="truncate">{proj.category}</span>
                    <span>·</span>
                    <span className="font-semibold text-slate-700">
                      {proj.status}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigateTab('projects')}
                  className="text-xs text-slate-400 hover:text-slate-800 p-1.5"
                  title="Edit project"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
