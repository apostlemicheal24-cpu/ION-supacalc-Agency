import React, { useState } from 'react';
import { CompanyInformation } from '../../types';
import { storage } from '../../services/storage';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Send,
  CheckCircle2,
  MessageSquare,
  Clock,
  Sparkles,
} from 'lucide-react';

interface ContactSectionProps {
  company: CompanyInformation;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ company }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    projectCategory: 'Structural Engineering',
    projectLocation: '',
    projectDescription: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const projectCategories = [
    'Structural Engineering & Detailing',
    'Residential Buildings (Duplex/Villa)',
    'Commercial Buildings & Offices',
    'High-Rise Structures',
    'Roads & Highway Construction',
    'Bridges & Viaducts',
    'Retaining Walls & Shoring',
    'Foundation Engineering & Raft Design',
    'Construction & Site Supervision',
    'Estimation & Bills of Quantities (BOQ)',
    'Industrial & Warehouse Structures',
    'Other Engineering Consultation',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Please enter your phone number.');
      return;
    }
    if (!formData.projectDescription.trim()) {
      setErrorMsg('Please provide a short description of your project.');
      return;
    }

    setSubmitting(true);
    try {
      // Save enquiry to local database / storage
      storage.addEnquiry({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        organization: formData.organization.trim() || undefined,
        projectCategory: formData.projectCategory,
        projectLocation: formData.projectLocation.trim() || 'Nigeria',
        projectDescription: formData.projectDescription.trim(),
      });

      setSubmitting(false);
      setSubmitted(true);
    } catch {
      setSubmitting(false);
      setErrorMsg('An error occurred while transmitting your request. Please try again.');
    }
  };

  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ION SupaCalc Structures & Construction Ltd,\n\nMy name is ${
        formData.fullName || 'Client'
      }.\nI am contacting you regarding: ${formData.projectCategory}.\nLocation: ${
        formData.projectLocation || 'Nigeria'
      }.\nDetails: ${formData.projectDescription || 'I would like to inquire about your engineering services.'}`
    );
    window.open(`https://wa.me/2348108900413?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0072CE]">
            <span className="w-6 h-0.5 bg-[#F36F21]" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Contact ION SupaCalc
          </h2>
          <div className="w-16 h-1 bg-[#0072CE] mt-4 mb-4" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Reach out to our engineering team for structural consultations, project coordination, BOQ reviews, or site visits.
          </p>
        </div>

        {/* 2-Column Layout: Left Details | Right Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Company Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-50/80 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                {company.companyName}
              </h3>
              <p className="text-xs text-[#F36F21] font-semibold tracking-wider uppercase mb-6">
                {company.tagline}
              </p>

              <div className="space-y-5 text-sm text-slate-700">
                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0072CE] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Official Email (Opens Gmail)
                    </div>
                    <div className="flex flex-col gap-1 mt-0.5">
                      <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=ionsupacalc@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-800 hover:text-[#0072CE] transition-colors flex items-center gap-1.5 font-medium"
                        title="Click to compose in Gmail to ionsupacalc@gmail.com"
                      >
                        <span className="text-[#0072CE] font-bold text-[11px] uppercase bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200">Main</span>
                        <span className="underline decoration-slate-300 hover:decoration-[#0072CE]">ionsupacalc@gmail.com</span>
                      </a>
                      <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=ionsupacalc24@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 hover:text-[#0072CE] transition-colors flex items-center gap-1.5 text-xs"
                        title="Click to compose in Gmail to ionsupacalc24@gmail.com"
                      >
                        <span className="text-slate-500 font-semibold text-[10px] uppercase bg-slate-100 px-1 py-0.2 rounded">2nd</span>
                        <span className="underline decoration-slate-300 hover:decoration-[#0072CE]">ionsupacalc24@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Phone & WhatsApp
                    </div>
                    <div className="flex flex-col gap-0.5 text-slate-600">
                      {company.phones.map((phone, idx) => (
                        <a
                          key={idx}
                          href={`tel:${phone}`}
                          className="hover:text-[#0072CE] transition-colors font-mono"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Locations */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 text-[#F36F21] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Operational Centers
                    </div>
                    <p className="text-slate-600">
                      {company.locations.join(' and ')}
                    </p>
                  </div>
                </div>

                {/* Office Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Office Address
                    </div>
                    <p className="text-slate-600">
                      {company.officeAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Remote Service Notice */}
              <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-start gap-3 text-xs text-slate-600 bg-white p-4 rounded-xl border border-slate-200">
                <Globe className="w-5 h-5 text-[#0072CE] shrink-0 mt-0.5" />
                <span>
                  <strong>Remote Engineering Services:</strong> {company.remoteServiceNotice}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-slate-200 shadow-sm">
              {submitted ? (
                <div className="text-center py-10 space-y-5 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Thank You! Your Enquiry Has Been Transmitted.
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    We have logged your project information into our administrative engineering queue. An engineer will examine your requirements and respond within 24 hours.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleOpenWhatsApp}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat on WhatsApp Instantly</span>
                    </button>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          organization: '',
                          projectCategory: 'Structural Engineering',
                          projectLocation: '',
                          projectDescription: '',
                        });
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      <span>Submit Another Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">
                      Send a Direct Project Message
                    </h3>
                    <span className="text-[11px] text-slate-400 font-mono">
                      * Required fields
                    </span>
                  </div>

                  {errorMsg && (
                    <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="e.g. Engr. John Musa"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0072CE] transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@organization.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0072CE] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="e.g. 08108900413"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0072CE] transition-colors"
                      />
                    </div>

                    {/* Organization */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Organization (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            organization: e.target.value,
                          })
                        }
                        placeholder="Company or Ministry"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0072CE] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Project Category */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Category *
                      </label>
                      <select
                        value={formData.projectCategory}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            projectCategory: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0072CE] transition-colors"
                      >
                        {projectCategories.map((cat, idx) => (
                          <option key={idx} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Project Location */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.projectLocation}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            projectLocation: e.target.value,
                          })
                        }
                        placeholder="e.g. Abuja, Bauchi, or other State"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0072CE] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Project Description & Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.projectDescription}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectDescription: e.target.value,
                        })
                      }
                      placeholder="Outline building height, site conditions, scope of structural calculations, architectural drawings, or supervision needed..."
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0072CE] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005fb0] active:bg-[#004a94] disabled:opacity-50 rounded-lg shadow-sm transition-all duration-200"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{submitting ? 'Transmitting...' : 'Submit Message'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenWhatsApp}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-200"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Chat on WhatsApp Directly</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
