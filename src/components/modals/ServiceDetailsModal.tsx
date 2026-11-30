import React from 'react';
import { ServiceItem } from '../../types';
import { X, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

interface ServiceDetailsModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: () => void;
}

export const ServiceDetailsModal: React.FC<ServiceDetailsModalProps> = ({
  service,
  onClose,
  onRequestQuote,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-[#0072CE] border border-[#0072CE]/20">
              SPECIFICATION {service.code}
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Engineering Specification
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {service.title}
            </h2>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Detailed Features */}
          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Included Engineering Capabilities
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Standard Deliverables if present */}
          {service.deliverables && service.deliverables.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#1E40AF]" />
                <span>Standard Deliverables & Documentation</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {service.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E40AF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onRequestQuote();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005fb0] active:bg-[#004a94] rounded-lg shadow-sm transition-colors"
          >
            <span>Request Scope Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
