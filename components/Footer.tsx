import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { store } from '@/data/store';
import { createWhatsAppLink } from '@/lib/whatsapp';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.55fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-xs text-sm leading-6 text-slate-400">
              Your neighbourhood destination for medicines, healthcare essentials and everyday
              wellness products.
            </p>
          </div>
          <div>
            <p className="footer-heading">Explore</p>
            <nav className="mt-5 grid gap-3">
              {footerLinks.map(link => (
                <a key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <p className="footer-heading">Contact</p>
            <div className="mt-5 grid gap-4 text-sm text-slate-400">
              <a href={`tel:${store.phone}`} className="footer-contact">
                <Phone size={15} /> {store.phone}
              </a>
              <a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="footer-contact"
              >
                <MessageCircle size={15} /> +91 {store.phone}
              </a>
              <span className="footer-contact">
                <MapPin size={15} /> {store.location}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Shri Shyam Medical Store. All Rights Reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 font-semibold text-slate-400 transition-colors hover:text-white"
          >
            Back to top <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
