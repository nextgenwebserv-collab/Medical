'use client';

import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { store } from '@/data/store';
import { createWhatsAppLink } from '@/lib/whatsapp';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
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

  const isActive = (href: string) => activeSection === href.replace('#', '');

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {[{ label: 'Home', href: '#home' }, ...links].map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveSection(link.href.slice(1))}
              aria-current={isActive(link.href) ? 'location' : undefined}
              className={`nav-link relative transition-colors duration-300 ${
                isActive(link.href)
                  ? 'active text-emerald-700'
                  : 'text-slate-600 hover:text-emerald-700'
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
            className="hidden items-center gap-2 text-sm font-semibold text-slate-700 transition-colors hover:text-emerald-700 xl:flex"
          >
            <Phone size={15} strokeWidth={2.2} />
            {store.phone}
          </a>

          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="button button-primary button-small"
          >
            WhatsApp order
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700 sm:hidden"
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
            {[{ label: 'Home', href: '#home' }, ...links].map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveSection(link.href.slice(1));
                  setIsOpen(false);
                }}
                className={`mobile-nav-link flex items-center justify-between ${
                  isActive(link.href) ? 'font-bold text-emerald-700' : ''
                }`}
              >
                {link.label}

                {isActive(link.href) && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                )}
              </a>
            ))}
          </nav>

          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="button button-primary mt-4 w-full"
            onClick={() => setIsOpen(false)}
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
