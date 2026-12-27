import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone } from 'lucide-react';
import { mapsUrl, store } from '@/data/store';
import { createWhatsAppLink } from '@/lib/whatsapp';

export function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#f4f8f5]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_-40px_rgba(15,23,42,0.35)] lg:grid-cols-[1fr_0.94fr]">
          <div className="p-7 sm:p-10 lg:p-14">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> Visit or message us
            </div>
            <h2 className="section-heading mt-5 max-w-lg">We are here when you need us.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-500">
              Reach out for a product enquiry, a quick question or directions to the store.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="flex gap-4">
                <span className="contact-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="contact-label">Location</p>
                  <p className="contact-value">{store.location}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="contact-icon">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="contact-label">Phone</p>
                  <a
                    href={`tel:${store.phone}`}
                    className="contact-value transition-colors hover:text-emerald-700"
                  >
                    {store.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="contact-icon">
                  <Clock3 size={18} />
                </span>
                <div>
                  <p className="contact-label">Opening hours</p>
                  <p className="contact-value">{store.hours}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="contact-icon">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <p className="contact-label">WhatsApp</p>
                  <a
                    href={createWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-value transition-colors hover:text-emerald-700"
                  >
                    +91 {store.phone}
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${store.phone}`} className="button button-primary">
                <Phone size={17} /> Call now
              </a>
              <a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="button button-secondary"
              >
                <MessageCircle size={17} /> WhatsApp us
              </a>
            </div>
          </div>
          <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-emerald-900 p-7 text-white sm:p-10 lg:min-h-full lg:p-14">
            <div className="contact-pattern" />
            <div className="relative z-10 flex items-start justify-between">
              <span className="rounded-full border border-emerald-300/30 bg-emerald-800/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-100">
                Local pharmacy
              </span>
              <MapPin size={22} className="text-emerald-300" />
            </div>
            <div className="relative z-10 mt-16 lg:mt-24">
              <p className="text-sm font-medium text-emerald-200">Shri Shyam Medical Store</p>
              <p className="mt-3 max-w-xs text-3xl font-semibold leading-tight tracking-[-0.04em]">
                Good health, close to home.
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-emerald-200"
              >
                Get directions <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
