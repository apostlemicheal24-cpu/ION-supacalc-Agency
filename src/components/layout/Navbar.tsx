import React, { useState, useEffect } from 'react';
import { SitePage } from '../../types';
import { Logo } from '../brand/Logo';
import {
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Home,
  Building2,
  Briefcase,
  Cpu,
  FolderKanban,
  Users,
  PhoneCall,
} from 'lucide-react';

interface NavbarProps {
  currentPage: SitePage;
  onNavigatePage: (page: SitePage) => void;
  onRequestQuote: () => void;
  onOpenAdmin: () => void;
}

interface NavItemConfig {
  page: SitePage;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItemConfig[] = [
  { page: 'home', label: 'Home', href: '/', icon: Home },
  { page: 'about', label: 'About Us', href: '/about', icon: Building2 },
  { page: 'services', label: 'Our Service', href: '/services', icon: Briefcase },
  { page: 'expertise', label: 'Our Expertise', href: '/expertise', icon: Cpu },
  { page: 'projects', label: 'Projects', href: '/projects', icon: FolderKanban },
  { page: 'team', label: 'Our Team', href: '/team', icon: Users },
  { page: 'contact', label: 'Contact Us', href: '/contact', icon: PhoneCall },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigatePage,
  onRequestQuote,
  onOpenAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleHireMeWhatsApp = () => {
    const message = encodeURIComponent(
      'Hello Engr. Micheal (ION SupaCalc Structures & Construction Ltd),\n\nI want to HIRE YOU for a structural engineering / construction project. Please let me know how we can proceed with calculations, drawings, and supervision.'
    );
    window.open(`https://wa.me/2348108900413?text=${message}`, '_blank');
  };

  const openGmail = (emailAddress: string) => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      emailAddress
    )}&su=${encodeURIComponent(
      'Inquiry for ION SupaCalc Structures & Construction Ltd'
    )}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSelectPage = (e: React.MouseEvent, page: SitePage) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigatePage(page);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b transition-all duration-200 ${
          isScrolled ? 'border-slate-200 shadow-sm py-2' : 'border-slate-200/70 py-2.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* TOP LEFT CORNER (BOTH DESKTOP & MOBILE):
                1. Three Horizontal Lines (Menu Icon)
                2. Single Admin Icon (ShieldCheck)
                3. Company Logo */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-slate-800 hover:text-[#0072CE] hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 flex items-center justify-center cursor-pointer"
                title={menuOpen ? 'Close Menu' : 'Open Navigation Menu'}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-2 text-amber-800 hover:text-white bg-amber-50 hover:bg-[#072147] border border-amber-300 hover:border-[#072147] rounded-lg transition-colors text-xs font-semibold cursor-pointer group"
                title="Admin Login"
                aria-label="Admin Login"
              >
                <ShieldCheck className="w-4 h-4 text-amber-600 group-hover:text-amber-300 shrink-0" />
                <span className="text-[11px] font-semibold hidden md:inline">Admin</span>
              </button>

              <a
                href="/"
                onClick={(e) => handleSelectPage(e, 'home')}
                className="flex items-center shrink-0 ml-0.5 hover:opacity-95 transition-opacity"
              >
                <Logo size="sm" className="lg:hidden" />
                <Logo size="md" className="hidden lg:flex" />
              </a>
            </div>

            {/* DESKTOP NAVIGATION BAR (All 7 sections) */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium text-slate-600"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <a
                    key={item.page}
                    href={item.href}
                    onClick={(e) => handleSelectPage(e, item.page)}
                    className={`relative py-1.5 whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[#0072CE] font-semibold'
                        : 'hover:text-[#072147]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0072CE] rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* RIGHT ACTIONS */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleHireMeWhatsApp}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                title="Hire Engr. Micheal directly on WhatsApp (08108900413)"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white stroke-none shrink-0" />
                <span>Hire Me</span>
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#072147] hover:bg-[#0072CE] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* RESPONSIVE SLIDE-OUT MENU PANEL (Outside <header> so fixed positioning spans 100vh cleanly on all devices) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          <aside
            aria-label="Mobile and desktop navigation menu"
            className="fixed top-0 left-0 bottom-0 w-72 sm:w-80 max-w-[85vw] bg-white shadow-2xl z-50 flex flex-col justify-between overflow-y-auto border-r border-slate-200 animate-in slide-in-from-left duration-200"
          >
            {/* Panel Header */}
            <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Clean Vertical Menu List */}
            <nav className="p-3 sm:p-4 space-y-1 flex-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.page;
                return (
                  <a
                    key={item.page}
                    href={item.href}
                    onClick={(e) => handleSelectPage(e, item.page)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#072147] text-white font-semibold'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-[#072147]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#F36F21]' : 'text-[#0072CE]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-white/80' : 'text-slate-400'
                      }`}
                    />
                  </a>
                );
              })}

              {/* Direct Email Shortcuts */}
              <div className="pt-4 mt-3 border-t border-slate-100 space-y-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openGmail('ionsupacalc@gmail.com');
                  }}
                  className="w-full text-left px-3 py-2 text-slate-600 hover:text-[#0072CE] hover:bg-slate-50 rounded-lg flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#0072CE] shrink-0" />
                  <span className="truncate">ionsupacalc@gmail.com</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openGmail('ionsupacalc24@gmail.com');
                  }}
                  className="w-full text-left px-3 py-2 text-slate-600 hover:text-[#0072CE] hover:bg-slate-50 rounded-lg flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate">ionsupacalc24@gmail.com</span>
                </button>
              </div>
            </nav>

            {/* Quick Actions Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleHireMeWhatsApp();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg cursor-pointer transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                <span>Hire Me (08108900413)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#072147] hover:bg-[#0072CE] rounded-lg cursor-pointer transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAdmin();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-lg transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>Admin Login</span>
              </button>

              <div className="pt-1.5 text-[11px] text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-[#0072CE] shrink-0" />
                  <span>08108900413 | 08106652840</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3 h-3 text-[#F36F21] shrink-0 mt-0.5" />
                  <span>Opposite MTN office, Abacha Road Karu, Abuja</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
