import React, { useState } from 'react';
import { Project } from '../../types';
import {
  X,
  MapPin,
  Calendar,
  CheckCircle2,
  Layers,
  Compass,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestQuote: () => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  project,
  onClose,
  onRequestQuote,
}) => {
  if (!project) return null;

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const images = project.images.length > 0
    ? project.images
    : [{ id: 'default', url: project.thumbnail, caption: project.title, isCover: true, type: 'photo' as const }];

  const currentImage = images[activeImageIdx] || images[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col my-auto">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0072CE]">
              {project.category}
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
              {project.status}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Main Title & Location */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {project.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-2">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#EA580C]" />
                <span className="font-medium">{project.location}</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Completion: {project.completionDate || 'Ongoing'}</span>
              </div>
            </div>
          </div>

          {/* Image Showcase & Gallery Thumbnails */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] bg-slate-950 rounded-xl overflow-hidden border border-slate-200 shadow-inner">
              <img
                src={currentImage.url}
                alt={currentImage.caption || project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    '/src/assets/images/hero_construction_engineering_1793804770921.jpg';
                }}
              />
              {currentImage.caption && (
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white text-xs">
                  {currentImage.caption}
                </div>
              )}
            </div>

            {/* Thumbnail Strip if multiple images */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={img.id || idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIdx === idx
                        ? 'border-[#1E40AF] ring-2 ring-blue-500/30'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.caption || `Thumbnail ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Overview */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Project Overview
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed">
              {project.detailedOverview || project.shortDescription}
            </p>
          </div>

          {/* Scope of Work */}
          {project.scopeOfWork && project.scopeOfWork.length > 0 && (
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#1E40AF]" />
                <span>Scope of Engineering Services</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {project.scopeOfWork.map((scope, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Engineering Approach */}
          {project.engineeringApproach && (
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#EA580C]" />
                <span>Engineering Approach & Technical Solutions</span>
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                {project.engineeringApproach}
              </p>
            </div>
          )}

          {/* Construction Stages if available */}
          {project.constructionStages && project.constructionStages.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                Execution Milestones
              </h3>
              <div className="space-y-2">
                {project.constructionStages.map((stage, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{stage}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            Need similar structural engineering or site supervision for your development?
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                const text = encodeURIComponent(
                  `Hello Engr. Micheal (ION SupaCalc),\n\nI am interested in your project work: "${project.title}".\nI want to HIRE YOU for a similar structural engineering / construction project.`
                );
                window.open(`https://wa.me/2348108900413?text=${text}`, '_blank');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-all"
              title="Hire Engr. Micheal on WhatsApp (08108900413)"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white stroke-none" />
              <span>Hire Me (WhatsApp)</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onRequestQuote();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005fb0] active:bg-[#004a94] rounded-lg shadow-sm transition-colors"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onClose}
              className="px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
