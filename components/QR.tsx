'use client';

import { Clock3, MapPin, MessageCircle, Phone, Printer } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { store } from '@/data/store';
import { createWhatsAppLink } from '@/lib/whatsapp';

const websiteUrl = 'https://shrishyam-medical.vercel.app'.replace(/\/$/, '');

const qrUrl = `${websiteUrl}/#products`;

export function QRsection() {
  return (
    <section id="contact" className="section-padding bg-[#f4f8f5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_-40px_rgba(15,23,42,0.35)] lg:grid-cols-[1fr_0.94fr]">
          {/* Contact Information */}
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

          {/* Pharmacy QR Standee */}
          <div className="flex flex-col items-center justify-center bg-[#0b6b63] p-6 sm:p-10 lg:p-12">
            {/* Printable Standee */}
            <div
              id="pharmacy-qr-standee"
              className="w-full max-w-[395px] overflow-hidden rounded-[30px] border border-[#0b8f83]/30 bg-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.22)]"
            >
              {/* Standee Header */}
              <div className="bg-[#0b6b63] px-5 py-6 text-center text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-50">
                  Scan for Medicine Prices
                </p>

                <h3 className="mt-2 text-xl font-bold tracking-tight">Shri Shyam Medical Store</h3>

                <p className="text-white/85 mt-1 text-sm">{store.location}</p>
              </div>

              {/* QR Code */}
              <div className="px-3 py-6 text-center">
                <div className="mx-auto flex h-[200px] w-[200px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                  <QRCodeSVG
                    value={qrUrl}
                    size={200}
                    level="H"
                    marginSize={1}
                    bgColor="#ffffff"
                    fgColor="#111827"
                  />
                </div>

                <h4 className="mt-5 text-lg font-bold text-slate-900">स्कैन करें · दवा के दाम देखें</h4>

                <p className="mt-2 break-all text-xs font-medium text-slate-500">
                  {websiteUrl.replace(/^https?:\/\//, '')}
                </p>

                {/* Pharmacy Details */}
                <div className="mt-6 grid grid-cols-2 gap-3 text-left">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[10px] font-medium text-slate-400">Drug Licence No.</p>
                    <p className="mt-1 text-xs font-bold text-slate-800">UP32/20/2024/08941</p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[10px] font-medium text-slate-400">Pharmacist Reg.</p>
                    <p className="mt-1 text-xs font-bold text-slate-800">UPPC-48291</p>
                  </div>
                </div>
              </div>

              {/* Standee Footer */}
              <div className="bg-[#101b35] px-4 py-3 text-center">
                <p className="text-[11px] font-semibold text-white">
                  Your Trusted Healthcare Partner
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
