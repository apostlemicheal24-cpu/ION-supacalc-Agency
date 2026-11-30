import React, { useState } from 'react';
import { ContactEnquiry } from '../types';
import { storage } from '../services/storage';
import {
  Mail,
  Phone,
  MessageSquare,
  Trash2,
  CheckCircle2,
  Clock,
  Building,
  MapPin,
  Save,
  X,
  ExternalLink,
} from 'lucide-react';

interface AdminEnquiriesProps {
  enquiries: ContactEnquiry[];
  onEnquiriesUpdated: () => void;
}

export const AdminEnquiries: React.FC<AdminEnquiriesProps> = ({
  enquiries,
  onEnquiriesUpdated,
}) => {
  const [filter, setFilter] = useState<'all' | 'new' | 'pending' | 'resolved'>('all');
  const [activeEnquiry, setActiveEnquiry] = useState<ContactEnquiry | null>(null);
  const [notes, setNotes] = useState('');

  const filtered = enquiries.filter((e) => {
    if (filter === 'all') return true;
    return e.status === filter;
  });

  const handleSelect = (enquiry: ContactEnquiry) => {
    setActiveEnquiry(enquiry);
    setNotes(enquiry.internalNotes || '');
  };

  const handleStatusChange = (id: string, status: 'new' | 'pending' | 'resolved') => {
    storage.updateEnquiry(id, { status });
    if (activeEnquiry?.id === id) {
      setActiveEnquiry({ ...activeEnquiry, status });
    }
    onEnquiriesUpdated();
  };

  const handleSaveNotes = () => {
    if (!activeEnquiry) return;
    storage.updateEnquiry(activeEnquiry.id, { internalNotes: notes });
    setActiveEnquiry({ ...activeEnquiry, internalNotes: notes });
    onEnquiriesUpdated();
  };

  const handleDelete = (id: string) => {
    storage.deleteEnquiry(id);
    if (activeEnquiry?.id === id) setActiveEnquiry(null);
    onEnquiriesUpdated();
  };

  const handleWhatsApp = (enquiry: ContactEnquiry) => {
    const cleanPhone = enquiry.phone.replace(/[^0-9]/g, '');
    const intlPhone = cleanPhone.startsWith('0')
      ? '234' + cleanPhone.slice(1)
      : cleanPhone;
    const msg = encodeURIComponent(
      `Hello ${enquiry.fullName},\n\nThank you for reaching out to ION SupaCalc Structures & Construction Ltd regarding your ${enquiry.projectCategory} project in ${enquiry.projectLocation}. I am following up on your consultation enquiry.`
    );
    window.open(`https://wa.me/${intlPhone}?text=${msg}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Client Inquiries & Project Leads
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review incoming project briefs, assign statuses, save engineering notes, and reply via WhatsApp or Email
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg text-xs shadow-sm self-start sm:self-auto">
          {(['all', 'new', 'pending', 'resolved'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-md capitalize font-medium transition-colors ${
                filter === tab
                  ? 'bg-[#1E40AF] text-white font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab} (
              {enquiries.filter((e) => (tab === 'all' ? true : e.status === tab)).length}
              )
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Left List (7 cols) | Right Detail View (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Enquiries List */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No enquiries match the current filter.
            </div>
          ) : (
            filtered.map((enq) => (
              <div
                key={enq.id}
                onClick={() => handleSelect(enq)}
                className={`p-4 transition-colors cursor-pointer ${
                  activeEnquiry?.id === enq.id
                    ? 'bg-blue-50/70 border-l-4 border-[#1E40AF]'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">
                      {enq.fullName}
                    </span>
                    {enq.organization && (
                      <span className="text-[11px] text-slate-500">
                        ({enq.organization})
                      </span>
                    )}
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      enq.status === 'new'
                        ? 'bg-blue-100 text-[#1E40AF]'
                        : enq.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {enq.status}
                  </span>
                </div>

                <div className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                  <span>{enq.projectCategory}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-slate-500 flex items-center gap-1 font-normal">
                    <MapPin className="w-3 h-3 text-[#EA580C]" /> {enq.projectLocation}
                  </span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 mt-1.5">
                  {enq.projectDescription}
                </p>

                <div className="mt-2.5 pt-2 border-t border-slate-100/60 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{new Date(enq.createdAt).toLocaleString()}</span>
                  <span className="text-[#1E40AF] font-semibold">Click to inspect</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected Enquiry Detail Panel */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-6 sticky top-24 space-y-5">
          {activeEnquiry ? (
            <>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {activeEnquiry.fullName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Received on {new Date(activeEnquiry.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(activeEnquiry.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded transition-colors"
                  title="Delete message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Status Switcher Buttons */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">Status:</span>
                {(['new', 'pending', 'resolved'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(activeEnquiry.id, st)}
                    className={`px-2.5 py-1 rounded text-xs uppercase font-bold tracking-wider transition-colors ${
                      activeEnquiry.status === st
                        ? 'bg-[#1E40AF] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Contact Information */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <a
                    href={`mailto:${activeEnquiry.email}`}
                    className="hover:underline font-medium text-slate-900"
                  >
                    {activeEnquiry.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                  <a
                    href={`tel:${activeEnquiry.phone}`}
                    className="hover:underline font-mono text-slate-900"
                  >
                    {activeEnquiry.phone}
                  </a>
                </div>
                {activeEnquiry.organization && (
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>{activeEnquiry.organization}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#EA580C] shrink-0" />
                  <span>{activeEnquiry.projectLocation}</span>
                </div>
              </div>

              {/* Message Details */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Project Category & Requirements
                </h3>
                <div className="p-1.5 bg-blue-50 text-[#1E40AF] text-xs font-bold rounded inline-block mb-2">
                  {activeEnquiry.projectCategory}
                </div>
                <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed whitespace-pre-wrap">
                  {activeEnquiry.projectDescription}
                </p>
              </div>

              {/* Internal Engineering Notes */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Internal Engineering Notes & Follow-up Log
                </h3>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record fee quotation notes, follow-up calls, site visit schedule..."
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                />
                <button
                  onClick={handleSaveNotes}
                  className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Notes</span>
                </button>
              </div>

              {/* Direct Reply Actions */}
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => handleWhatsApp(activeEnquiry)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Reply via WhatsApp</span>
                </button>

                <a
                  href={`mailto:${activeEnquiry.email}?subject=ION SupaCalc Engineering Consultation: ${activeEnquiry.projectCategory}`}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Official Email</span>
                </a>
              </div>
            </>
          ) : (
            <div className="py-16 text-center text-slate-400 text-xs">
              Select an enquiry from the list to view specifications, reply via WhatsApp, or record internal notes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
