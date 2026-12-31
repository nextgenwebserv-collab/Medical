'use client';

import { useEffect, useState } from 'react';
import { History as HistoryIcon, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { store } from '@/data/store';
import { createWhatsAppLink } from '@/lib/whatsapp';

const links = [
  { label: 'Licence', href: '#licence' },
  { label: 'About', href: '#about' },
  { label: 'Medicine Stock', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', ...links.map(link => link.href.slice(1))];

    const observer = new IntersectionObserver(
      entries => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const isActive = (href: string) => activeSection === href.replace('#', '');

  const navigationLinks = [{ label: 'Home', href: '#home' }, ...links];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      {/* PHARMACY COMPLIANCE BAR */}
      <div
        className={`hidden overflow-hidden transition-all duration-300 ease-in-out lg:block ${
          isScrolled ? 'max-h-0 -translate-y-full opacity-0' : 'max-h-20 translate-y-0 opacity-100'
        }`}
      >
        <div className="border-y border-slate-800 bg-[#0f172a] text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-1 sm:px-6 lg:flex-nowrap">
            {/* LEFT CONTENT */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="shrink-0 text-teal-300" />
                <span className="text-xs font-semibold">
                  FSDA Compliant Digital Pharmacy Portal
                </span>
              </div>

              <span className="hidden h-6 w-px bg-slate-600 sm:block" />

              <span className="text-xs font-medium font-semibold tracking-wide text-teal-400 sm:text-xs">
                Circular No: FSDA/OC/2026-27/3208
              </span>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                <span>Last Stock Updated: Today, 10:30 AM</span>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-teal-500/50 hover:bg-slate-700"
              >
                <HistoryIcon size={16} />
                View Audit History
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navigationLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveSection(link.href.slice(1))}
              aria-current={isActive(link.href) ? 'location' : undefined}
              className={`nav-link relative font-semibold tracking-tight transition-colors duration-300 ${
                isActive(link.href)
                  ? 'active text-[#0b6b63]'
                  : 'text-slate-600 hover:text-[#0b6b63]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 sm:flex">
          <a
            href={`tel:${store.phone}`}
            className="hidden items-center gap-2 text-sm font-semibold text-slate-700 transition-colors hover:text-[#0b6b63] xl:flex"
          >
            <Phone size={15} strokeWidth={2.2} />
            {store.phone}
          </a>

          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="button button-primary button-small font-semibold"
          >
            WhatsApp order
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition-colors hover:border-[#0b6b63] hover:text-[#0b6b63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b6b63]/30 sm:hidden"
          onClick={() => setIsOpen(open => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl sm:hidden"
        >
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navigationLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveSection(link.href.slice(1));
                  setIsOpen(false);
                }}
                className={`mobile-nav-link flex items-center justify-between font-medium tracking-tight transition-colors ${
                  isActive(link.href)
                    ? 'font-bold text-[#0b6b63]'
                    : 'text-slate-600 hover:bg-[#f0fdfa] hover:text-[#0b6b63]'
                }`}
              >
                {link.label}

                {isActive(link.href) && <span className="h-1.5 w-1.5 rounded-full bg-[#0b6b63]" />}
              </a>
            ))}
          </nav>

          {/* Mobile WhatsApp Button */}
          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="button button-primary mt-4 w-full font-semibold"
            onClick={() => setIsOpen(false)}
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
