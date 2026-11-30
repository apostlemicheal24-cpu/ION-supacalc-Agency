/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { storage } from './services/storage';
import {
  CompanyInformation,
  ContactEnquiry,
  FounderProfile,
  MediaItem,
  Project,
  ServiceItem,
  SitePage,
  TechnicalSkill,
} from './types';

// Layout & Navigation
import { Navbar } from './components/layout/Navbar';
import { PageHeader } from './components/layout/PageHeader';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';

// Compact Homepage Components
import { Hero } from './components/home/Hero';
import { HomeOverview } from './components/home/HomeOverview';

// Dedicated Page Sections
import { AboutSection } from './components/home/AboutSection';
import { FounderSection } from './components/home/FounderSection';
import { ServicesSection } from './components/home/ServicesSection';
import { TechnicalExpertise } from './components/home/TechnicalExpertise';
import { ProjectsSection } from './components/home/ProjectsSection';
import { ProcessSection } from './components/home/ProcessSection';
import { WhyChooseSection } from './components/home/WhyChooseSection';
import { ClientsSection } from './components/home/ClientsSection';
import { ContactSection } from './components/home/ContactSection';

// Modals
import { ProjectDetailsModal } from './components/modals/ProjectDetailsModal';
import { ServiceDetailsModal } from './components/modals/ServiceDetailsModal';
import { QuoteModal } from './components/modals/QuoteModal';

// Admin CMS Components
import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';

const PATH_TO_PAGE: Record<string, SitePage> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/expertise': 'expertise',
  '/projects': 'projects',
  '/team': 'team',
  '/contact': 'contact',
};

const PAGE_TO_PATH: Record<SitePage, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  expertise: '/expertise',
  projects: '/projects',
  team: '/team',
  contact: '/contact',
};

const resolveRouteFromWindow = (): { view: 'site' | 'admin'; page: SitePage } => {
  if (typeof window === 'undefined') {
    return { view: 'site', page: 'home' };
  }
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname.startsWith('/admin')) {
    return { view: 'admin', page: 'home' };
  }
  return { view: 'site', page: PATH_TO_PAGE[pathname] || 'home' };
};

export default function App() {
  // Data States
  const [projects, setProjects] = useState<Project[]>(() => storage.getProjects());
  const [services, setServices] = useState<ServiceItem[]>(() => storage.getServices());
  const [skills, setSkills] = useState<TechnicalSkill[]>(() => storage.getSkills());
  const [founder, setFounder] = useState<FounderProfile>(() => storage.getFounder());
  const [company, setCompany] = useState<CompanyInformation>(() => storage.getCompanyInfo());
  const [media, setMedia] = useState<MediaItem[]>(() => storage.getMediaLibrary());
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>(() => storage.getEnquiries());

  // Routing State
  const initialRoute = resolveRouteFromWindow();
  const [view, setView] = useState<'site' | 'admin'>(initialRoute.view);
  const [currentPage, setCurrentPage] = useState<SitePage>(initialRoute.page);

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return storage.getAdminAuth().isAuthenticated;
  });

  // Modals state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<string>('Structural Engineering');

  // Refresh data from storage
  const refreshData = useCallback(() => {
    setProjects(storage.getProjects());
    setServices(storage.getServices());
    setSkills(storage.getSkills());
    setFounder(storage.getFounder());
    setCompany(storage.getCompanyInfo());
    setMedia(storage.getMediaLibrary());
    setEnquiries(storage.getEnquiries());
    setIsAdminAuthenticated(storage.getAdminAuth().isAuthenticated);
  }, []);

  // Sync listener for cross-component storage changes and initial Supabase load
  useEffect(() => {
    const handleDataUpdate = () => {
      refreshData();
    };

    window.addEventListener('ionsupacalc:data_updated', handleDataUpdate);
    void storage.initFromSupabase();
    return () => window.removeEventListener('ionsupacalc:data_updated', handleDataUpdate);
  }, [refreshData]);

  // URL route sync
  useEffect(() => {
    const handlePopState = () => {
      const next = resolveRouteFromWindow();
      setView(next.view);
      setCurrentPage(next.page);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Navigation Handlers
  const navigateToAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPage = (page: SitePage) => {
    const nextPath = PAGE_TO_PATH[page] || '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setView('site');
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSite = () => {
    navigateToPage('home');
  };

  const handleAdminLogout = () => {
    storage.logout();
    setIsAdminAuthenticated(false);
  };

  const openQuoteModalWithCategory = (category: string) => {
    setQuoteCategory(category);
    setQuoteModalOpen(true);
  };

  // Render Admin View
  if (view === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <AdminLogin
          onLoginSuccess={() => {
            setIsAdminAuthenticated(true);
            refreshData();
          }}
          onBackToSite={navigateToSite}
        />
      );
    }

    return (
      <AdminLayout
        onBackToSite={navigateToSite}
        onLogout={handleAdminLogout}
        projects={projects}
        founder={founder}
        company={company}
        media={media}
        enquiries={enquiries}
        onDataRefresh={refreshData}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-[#1E40AF] selection:text-white">
      {/* Compact Sticky Single-Row Header & Slide-Out Navigation Panel */}
      <Navbar
        currentPage={currentPage}
        onNavigatePage={navigateToPage}
        onRequestQuote={() => setQuoteModalOpen(true)}
        onOpenAdmin={navigateToAdmin}
      />

      {/* Dedicated Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <Hero
              company={company}
              founder={founder}
              onRequestQuote={() => setQuoteModalOpen(true)}
              onExploreProjects={() => navigateToPage('projects')}
              onViewFounder={() => navigateToPage('team')}
            />
            <HomeOverview
              projects={projects}
              skills={skills}
              company={company}
              onSelectProject={(project) => setSelectedProject(project)}
              onNavigatePage={navigateToPage}
              onRequestQuote={() => setQuoteModalOpen(true)}
            />
          </>
        )}

        {currentPage === 'about' && (
          <>
            <PageHeader
              eyebrow="Corporate Profile"
              title="About ION SupaCalc"
              description="Our mission, core engineering values, quality philosophy, and institutional partners across Nigeria."
              currentLabel="About Us"
              onBackHome={navigateToPage}
            />
            <AboutSection company={company} />
            <WhyChooseSection />
            <ClientsSection
              onRequestQuote={() => setQuoteModalOpen(true)}
              onContactClick={() => navigateToPage('contact')}
            />
          </>
        )}

        {currentPage === 'services' && (
          <>
            <PageHeader
              eyebrow="Engineering Disciplines"
              title="Our Service"
              description="End-to-end structural analysis, CAD detailing, foundation engineering, and construction supervision."
              currentLabel="Our Service"
              onBackHome={navigateToPage}
            />
            <ServicesSection
              services={services}
              onSelectService={(service) => setSelectedService(service)}
              onRequestQuote={() => setQuoteModalOpen(true)}
            />
            <ProcessSection />
          </>
        )}

        {currentPage === 'expertise' && (
          <>
            <PageHeader
              eyebrow="Computational Capabilities"
              title="Our Expertise"
              description="Modern finite-element modeling software, manual equilibrium checks, and international building code compliance."
              currentLabel="Our Expertise"
              onBackHome={navigateToPage}
            />
            <TechnicalExpertise skills={skills} />
          </>
        )}

        {currentPage === 'projects' && (
          <>
            <PageHeader
              eyebrow="Engineering Portfolio"
              title="Projects & Case Studies"
              description="Browse structural designs, residential and commercial developments, bridges, and site supervision projects."
              currentLabel="Projects"
              onBackHome={navigateToPage}
            />
            <ProjectsSection
              projects={projects}
              onSelectProject={(project) => setSelectedProject(project)}
              onRequestQuote={() => setQuoteModalOpen(true)}
            />
          </>
        )}

        {currentPage === 'team' && (
          <>
            <PageHeader
              eyebrow="Leadership"
              title="Our Team & Founder"
              description="Meet the Principal Structural Engineer leading ION SupaCalc Structures & Construction Ltd."
              currentLabel="Our Team"
              onBackHome={navigateToPage}
            />
            <FounderSection
              founder={founder}
              onContactClick={() => navigateToPage('contact')}
            />
          </>
        )}

        {currentPage === 'contact' && (
          <>
            <PageHeader
              eyebrow="Get in Touch"
              title="Contact ION SupaCalc"
              description="Connect with our Abuja & Bauchi engineering offices for consultations, BOQ reviews, or project enquiries."
              currentLabel="Contact Us"
              onBackHome={navigateToPage}
            />
            <ContactSection company={company} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        company={company}
        onOpenAdmin={navigateToAdmin}
        onNavigatePage={navigateToPage}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Interactive Modals */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={() => {
          setSelectedProject(null);
          setQuoteModalOpen(true);
        }}
      />

      <ServiceDetailsModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={() => {
          const serviceTitle = selectedService?.title || 'Structural Engineering';
          setSelectedService(null);
          openQuoteModalWithCategory(serviceTitle);
        }}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        defaultCategory={quoteCategory}
      />
    </div>
  );
}
