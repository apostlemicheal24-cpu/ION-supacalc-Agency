import React from 'react';
import { SitePage } from '../../types';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  currentLabel: string;
  onBackHome: (page: SitePage) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  currentLabel,
  onBackHome,
}) => {
  return (
    <section className="pt-22 sm:pt-26 pb-8 sm:pb-10 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4" aria-label="Breadcrumb">
          <button
            type="button"
            onClick={() => onBackHome('home')}
            className="hover:text-[#0072CE] font-medium transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-semibold">{currentLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0072CE]">
            {eyebrow}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#072147] tracking-tight mt-1.5 leading-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
