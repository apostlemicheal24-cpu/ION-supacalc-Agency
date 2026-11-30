import React from 'react';
import { CompanyInformation, SitePage } from '../../types';
import { Logo } from '../brand/Logo';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Shield,
  MessageCircle,
} from 'lucide-react';

interface FooterProps {
  company: CompanyInformation;
  onOpenAdmin: () => void;
  onNavigatePage: (page: SitePage) => void;
}

export const Footer: React.FC<FooterProps> = ({
  company,
  onOpenAdmin,
  onNavigatePage,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { label: string; page: SitePage; href: string }[] = [
    { label: 'Home', page: 'home', href: '/' },
    { label: 'About Us', page: 'about', href: '/about' },
    { label: 'Our Service', page: 'services', href: '/services' },
    { label: 'Our Expertise', page: 'expertise', href: '/expertise' },
    { label: 'Projects', page: 'projects', href: '/projects' },
    { label: 'Our Team', page: 'team', href: '/team' },
    { label: 'Contact Us', page: 'contact', href: '/contact' },
  ];

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-10 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80">
          {/* Col 1: Brand & Description */}
          <div className="lg:col-span-5 space-y-4">
            <Logo size="md" theme="dark" showTagline={true} />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm pt-1">
              ION SupaCalc Structures &amp; Construction Ltd delivers structural design, civil infrastructure, and construction supervision across Nigeria.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/2348108900413?text=Hello%20Engr.%20Micheal%20(ION%20SupaCalc%20Structures%20%26%20Construction%20Ltd)%2C%20I%20would%20like%20to%20HIRE%20YOU%20for%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                <span>Hire Me (08108900413)</span>
              </a>

              <a
                href={
                  company.socialLinks?.facebook ||
                  'https://www.facebook.com/profile.php?id=61591496314834'
                }
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook Company Page"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 hover:text-blue-400 flex items-center justify-center text-slate-300 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              <a
                href={company.socialLinks.instagram || 'https://instagram.com/ionsupacalc'}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram Page"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-pink-500 hover:text-pink-400 flex items-center justify-center text-slate-300 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              {navLinks.map((link) => (
                <li key={link.page}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage(link.page);
                    }}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Official Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Official Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                <span>{company.officeAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1 text-xs sm:text-sm">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=ionsupacalc@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white text-slate-300 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-white font-semibold">Main:</span>
                    <span className="underline decoration-slate-500 hover:decoration-white">
                      ionsupacalc@gmail.com
                    </span>
                  </a>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=ionsupacalc24@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white text-slate-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>2nd:</span>
                    <span className="underline decoration-slate-600 hover:decoration-white">
                      ionsupacalc24@gmail.com
                    </span>
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {company.phones.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone}`}
                      className="hover:text-white transition-colors font-mono"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>{company.copyrightText}</div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin CMS Portal</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
