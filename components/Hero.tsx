import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock3,
  LocateFixedIcon,
  MapIcon,
  MapPinIcon,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { createWhatsAppLink } from '@/lib/whatsapp';
import { mapsUrl } from '@/data/store';

const trustPoints = [
  { label: 'Convenient ordering', icon: MessageCircle },
  { label: 'Customer-focused service', icon: ShieldCheck },
  { label: 'Healthcare essentials', icon: Check },
];

export function Hero() {
  return (
    <section id="home" className="hero-section relative overflow-hidden pt-[118px]">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:pb-28">
        <div className="animate-fade-up relative z-10">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-100 bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900 shadow-sm">
            <BadgeCheck size={18} strokeWidth={2.5} className="shrink-0 text-emerald-800" />
            Verified Licensed Pharmacy · Uttar Pradesh
          </div>
          <h1 className="text-balance mt-4 max-w-2xl text-[3.25rem] font-semibold leading-[1.03] tracking-[-0.065em] text-slate-950 sm:text-5xl lg:text-[4.1rem]">
            Shri Shyam
            <br />
            <span className="text-[#0b6b63]">Medical Store</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-slate-600 sm:text-lg">
            Shri Shyam Medical Store is your neighbourhood destination for medicines, healthcare
            essentials and everyday wellness products.
            <br />
          </p>
          <p className="mt-2 text-lg font-medium leading-8 text-slate-600 sm:text-lg">
            असली दवाइयाँ · पारदर्शी दाम · पंजीकृत फार्मासिस्ट
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="tel:+918340593996" className="button button-primary group text-white">
              <Phone size={18} />
              +91 8340593996
            </a>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-secondary group"
            >
              <MapPinIcon size={18} />
              Get directions
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-slate-200 pt-6">
            {trustPoints.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 text-sm font-semibold text-slate-600"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Icon size={13} strokeWidth={2.5} />
                </span>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="animate-fade-up-delayed relative z-10">
          <div className="hero-image-wrap relative ml-auto max-w-[480px]">
            <div className="hero-image-frame absolute -inset-3 rounded-[2.3rem] border border-emerald-200/70" />
            <div className="relative aspect-[0.91] overflow-hidden rounded-[2rem] bg-emerald-950 shadow-[0_30px_80px_-25px_rgba(15,118,110,0.45)]">
              <Image
                src="https://uploads.onecompiler.io/42zhuec4k/1798645377915/warehouse.webp"
                alt="Pharmacist working in a welcoming pharmacy"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/5 to-transparent" />
              <div className="bg-slate-950/45 absolute inset-x-6 bottom-6 rounded-2xl border border-white/20 p-5 text-white backdrop-blur-md sm:inset-x-8 sm:bottom-8 sm:p-6">
                <div className="flex items-center justify-between gap-5">
                  <div>
                    <p className="text-sm font-medium text-emerald-100">Here when you need us</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight">
                      Care that feels close to home.
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-emerald-950">
                    <Clock3 size={20} />
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-stat absolute -left-7 top-12 hidden w-44 rounded-2xl border border-white bg-white p-4 shadow-[0_18px_45px_-18px_rgba(15,23,42,0.35)] sm:block">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
                Open daily
              </p>
              <p className="mt-1.5 text-sm font-semibold leading-5 text-slate-900">
                Morning 8:00 AM
                <br />
                Night 10:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400 lg:flex">
        <span className="h-px w-10 bg-slate-300" /> Scroll to explore{' '}
        <span className="h-px w-10 bg-slate-300" />
      </div>
    </section>
  );
}
