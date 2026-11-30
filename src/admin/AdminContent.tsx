import React, { useState } from 'react';
import { CompanyInformation } from '../types';
import { storage } from '../services/storage';
import { Save, CheckCircle2, RotateCcw } from 'lucide-react';

interface AdminContentProps {
  company: CompanyInformation;
  onContentUpdated: () => void;
}

export const AdminContent: React.FC<AdminContentProps> = ({
  company,
  onContentUpdated,
}) => {
  const [content, setContent] = useState<CompanyInformation>({ ...company });
  const [success, setSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    storage.saveCompanyInfo(content);
    setSuccess(true);
    onContentUpdated();
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleCoreValueChange = (
    index: number,
    field: 'title' | 'description',
    val: string
  ) => {
    const updatedValues = [...content.coreValues];
    updatedValues[index] = { ...updatedValues[index], [field]: val };
    setContent({ ...content, coreValues: updatedValues });
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Website Content Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Update homepage headlines, copy, vision, values, contact points, and social links
          </p>
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#1E40AF] hover:bg-blue-700 rounded-lg shadow-sm transition-colors self-start sm:self-auto"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save All Changes</span>
        </button>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Website content saved successfully! Frontend is now refreshed with your changes.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* Hero Section Copy */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            Homepage Hero Section
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Hero Supporting Headline / Tagline
            </label>
            <input
              type="text"
              value={content.heroSupporting}
              onChange={(e) =>
                setContent({ ...content, heroSupporting: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Hero Main Headline
            </label>
            <input
              type="text"
              value={content.heroHeadline}
              onChange={(e) =>
                setContent({ ...content, heroHeadline: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Hero Description Paragraph
            </label>
            <textarea
              rows={3}
              value={content.heroDescription}
              onChange={(e) =>
                setContent({ ...content, heroDescription: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>

        {/* About, Vision & Mission */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            About ION SupaCalc & Institutional Purpose
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Company Introduction (About Us)
            </label>
            <textarea
              rows={4}
              value={content.aboutText}
              onChange={(e) =>
                setContent({ ...content, aboutText: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Our Vision
              </label>
              <textarea
                rows={3}
                value={content.vision}
                onChange={(e) =>
                  setContent({ ...content, vision: e.target.value })
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Our Mission
              </label>
              <textarea
                rows={3}
                value={content.mission}
                onChange={(e) =>
                  setContent({ ...content, mission: e.target.value })
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
              />
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            The 7 Core Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.coreValues.map((val, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <input
                  type="text"
                  value={val.title}
                  onChange={(e) =>
                    handleCoreValueChange(idx, 'title', e.target.value)
                  }
                  className="w-full px-2.5 py-1 text-xs font-bold bg-white border border-slate-200 rounded"
                />
                <textarea
                  rows={2}
                  value={val.description}
                  onChange={(e) =>
                    handleCoreValueChange(idx, 'description', e.target.value)
                  }
                  className="w-full px-2.5 py-1 text-xs bg-white border border-slate-200 rounded"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Contact Details & Addresses */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            Company Contact & Physical Addresses
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Main Company Email
              </label>
              <input
                type="email"
                value={content.primaryEmail}
                onChange={(e) =>
                  setContent({ ...content, primaryEmail: e.target.value })
                }
                placeholder="ionsupacalc@gmail.com"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                2nd Company Email
              </label>
              <input
                type="email"
                value={content.secondaryEmail || ''}
                onChange={(e) =>
                  setContent({ ...content, secondaryEmail: e.target.value })
                }
                placeholder="ionsupacalc24@gmail.com"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Phone Numbers (comma-separated)
              </label>
              <input
                type="text"
                value={content.phones.join(', ')}
                onChange={(e) =>
                  setContent({
                    ...content,
                    phones: e.target.value.split(',').map((p) => p.trim()),
                  })
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Physical Office Address (Abuja)
            </label>
            <input
              type="text"
              value={content.officeAddress}
              onChange={(e) =>
                setContent({ ...content, officeAddress: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Remote Engineering Service Notice
            </label>
            <input
              type="text"
              value={content.remoteServiceNotice}
              onChange={(e) =>
                setContent({ ...content, remoteServiceNotice: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        {/* Social Links & Footer */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            Social Media Links & Footer Info
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                WhatsApp Link
              </label>
              <input
                type="text"
                value={content.socialLinks.whatsapp}
                onChange={(e) =>
                  setContent({
                    ...content,
                    socialLinks: { ...content.socialLinks, whatsapp: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Facebook Page URL
              </label>
              <input
                type="text"
                value={content.socialLinks.facebook}
                onChange={(e) =>
                  setContent({
                    ...content,
                    socialLinks: { ...content.socialLinks, facebook: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Instagram Page URL
              </label>
              <input
                type="text"
                value={content.socialLinks.instagram}
                onChange={(e) =>
                  setContent({
                    ...content,
                    socialLinks: { ...content.socialLinks, instagram: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Footer Copyright Text
            </label>
            <input
              type="text"
              value={content.copyrightText}
              onChange={(e) =>
                setContent({ ...content, copyrightText: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        {/* Save Bar */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#1E40AF] hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save All Content Updates</span>
          </button>
        </div>
      </form>
    </div>
  );
};
