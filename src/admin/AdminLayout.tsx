import React, { useState } from 'react';
import { Logo } from '../components/brand/Logo';
import { storage } from '../services/storage';
import {
  LayoutDashboard,
  Building2,
  FileEdit,
  UserCheck,
  Image,
  Inbox,
  LogOut,
  ExternalLink,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';
import { AdminOverview } from './AdminOverview';
import { AdminProjects } from './AdminProjects';
import { AdminContent } from './AdminContent';
import { AdminProfile } from './AdminProfile';
import { AdminMedia } from './AdminMedia';
import { AdminEnquiries } from './AdminEnquiries';
import {
  CompanyInformation,
  ContactEnquiry,
  FounderProfile,
  MediaItem,
  Project,
} from '../types';

interface AdminLayoutProps {
  onBackToSite: () => void;
  onLogout: () => void;
  projects: Project[];
  founder: FounderProfile;
  company: CompanyInformation;
  media: MediaItem[];
  enquiries: ContactEnquiry[];
  onDataRefresh: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  onBackToSite,
  onLogout,
  projects,
  founder,
  company,
  media,
  enquiries,
  onDataRefresh,
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'projects' | 'content' | 'profile' | 'media' | 'enquiries'
  >('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;

  const navTabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects Portfolio', icon: Building2, badge: projects.length },
    { id: 'content', label: 'Website Content', icon: FileEdit },
    { id: 'profile', label: 'Founder Profile', icon: UserCheck },
    { id: 'media', label: 'Media Library', icon: Image, badge: media.length },
    {
      id: 'enquiries',
      label: 'Client Enquiries',
      icon: Inbox,
      badge: newEnquiriesCount > 0 ? `${newEnquiriesCount} new` : undefined,
      badgeColor: 'bg-blue-600 text-white',
    },
  ];

  const handleResetDefaults = () => {
    if (
      window.confirm(
        'Reset all demo data back to default initial seed? (This will restore default projects and information)'
      )
    ) {
      storage.resetToDefaults();
      onDataRefresh();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row text-slate-900">
      {/* Mobile Header */}
      <div className="lg:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800">
        <Logo size="sm" theme="dark" />
        <div className="flex items-center gap-2">
          <button
            onClick={onBackToSite}
            className="px-2.5 py-1 text-xs bg-slate-800 rounded text-slate-300"
          >
            Website
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 text-slate-300 hover:text-white"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-950 text-slate-300 flex flex-col justify-between p-4 transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6">
          {/* Logo & Platform Info */}
          <div className="px-2 pt-2 pb-4 border-b border-slate-800/80">
            <Logo size="md" theme="dark" />
            <div className="mt-3 px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>ADMIN CONSOLE</span>
              <span className="text-emerald-400 font-bold">ONLINE</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'bg-[#1E40AF] text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </div>

                  {tab.badge !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                        tab.badgeColor || 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions & User Profile Card */}
        <div className="space-y-4 pt-4 border-t border-slate-800/80">
          <div className="px-3 py-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center gap-3">
            <img
              src={founder.photoUrl}
              alt={founder.name}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-slate-700"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-white truncate">
                {founder.name}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                Super Administrator
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <button
              onClick={onBackToSite}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Public Website</span>
            </button>

            <button
              onClick={handleResetDefaults}
              className="w-full flex items-center justify-center gap-2 px-3 py-1.5 text-[11px] text-slate-400 hover:text-slate-200 hover:bg-slate-900 rounded-lg transition-colors"
              title="Reset data to default initial state"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Demo Seed Data</span>
            </button>

            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/40 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {activeTab === 'overview' && (
          <AdminOverview
            projects={projects}
            enquiries={enquiries}
            onNavigateTab={(tab) => setActiveTab(tab as any)}
            onNewProject={() => setActiveTab('projects')}
          />
        )}

        {activeTab === 'projects' && (
          <AdminProjects
            projects={projects}
            onProjectUpdated={onDataRefresh}
          />
        )}

        {activeTab === 'content' && (
          <AdminContent
            company={company}
            onContentUpdated={onDataRefresh}
          />
        )}

        {activeTab === 'profile' && (
          <AdminProfile
            founder={founder}
            onProfileUpdated={onDataRefresh}
          />
        )}

        {activeTab === 'media' && (
          <AdminMedia
            media={media}
            onMediaUpdated={onDataRefresh}
          />
        )}

        {activeTab === 'enquiries' && (
          <AdminEnquiries
            enquiries={enquiries}
            onEnquiriesUpdated={onDataRefresh}
          />
        )}
      </main>
    </div>
  );
};
