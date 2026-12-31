'use client';

import Image from 'next/image';
import { useMemo, useState, type FormEvent } from 'react';
import {
  MessageCircle,
  Search,
  Package,
  Clock3,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Pill,
} from 'lucide-react';

import { products } from '@/data/products';
import { createWhatsAppLink } from '@/lib/whatsapp';

type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

type Medicine = {
  name: string;
  image: string;
  alt: string;
  category: string;
  manufacturer: string;
  batch: string;
  pack: string;
  status: StockStatus;
  mrp: number;
  ptr?: number;
  ptc?: number;
  genericName?: string;
};

const inventory = products as unknown as Medicine[];

type FilterType = 'All' | StockStatus;

const filters: FilterType[] = ['All', 'In Stock', 'Low Stock', 'Out of Stock'];

export function Products() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [hospitalMode, setHospitalMode] = useState(false);

  const [requestName, setRequestName] = useState('');
  const [requestMobile, setRequestMobile] = useState('');
  const [requestMedicine, setRequestMedicine] = useState('');

  // SEARCH AND FILTER
  const filteredProducts = useMemo(() => {
    return inventory.filter(product => {
      const matchesSearch = [
        product.name,
        product.genericName,
        product.category,
        product.manufacturer,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesFilter = activeFilter === 'All' || product.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  // STOCK COUNTS
  const counts = {
    All: inventory.length,
    'In Stock': inventory.filter(p => p.status === 'In Stock').length,
    'Low Stock': inventory.filter(p => p.status === 'Low Stock').length,
    'Out of Stock': inventory.filter(p => p.status === 'Out of Stock').length,
  };

  // STOCK BADGES
  const statusStyle = (status: StockStatus) => {
    switch (status) {
      case 'In Stock':
        return {
          className: 'border-emerald-200 bg-emerald-50 text-emerald-700',
          Icon: CheckCircle2,
          mobileLabel: 'In Stock',
        };

      case 'Low Stock':
        return {
          className: 'border-amber-200 bg-amber-50 text-amber-700',
          Icon: AlertCircle,
          mobileLabel: 'Low Stock',
        };

      default:
        return {
          className: 'border-rose-200 bg-rose-50 text-rose-700',
          Icon: XCircle,
          mobileLabel: 'Out of Stock',
        };
    }
  };

  // WHATSAPP REQUEST FORM
  const handleRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = `Hello Shri Shyam Medical Store,

I want to request a medicine.

Name: ${requestName}
Mobile: ${requestMobile}
Medicine: ${requestMedicine}

Please let me know its availability and price.`;

    window.open(createWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="products" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =========================================
            HEADER
        ========================================= */}

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-teal-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Updated weekly · Last update: Today, 10:30 AM
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Live Medicine Stock & Price List
            </h2>

            <p className="mt-1 text-sm text-slate-500">दवा उपलब्धता एवं मूल्य सूची</p>
          </div>

          {/* HOSPITAL MODE */}
          <button
            type="button"
            onClick={() => setHospitalMode(!hospitalMode)}
            aria-pressed={hospitalMode}
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-teal-300"
          >
            <span>
              <span className="block text-xs font-semibold text-slate-700">Hospital Mode</span>

              <span className="text-[11px] text-slate-400">Show PTR & PTC</span>
            </span>

            <span
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                hospitalMode ? 'bg-teal-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                  hospitalMode ? 'left-6' : 'left-1'
                }`}
              />
            </span>
          </button>
        </div>

        {/* =========================================
            SEARCH AND FILTERS
        ========================================= */}

        <div className="mb-5 flex flex-col gap-3 lg:flex-row">
          {/* SEARCH */}
          <div className="relative min-w-0 flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by brand name or generic salt..."
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
            />
          </div>

          {/* FILTERS */}
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {filters.map(filter => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-3 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-700'
                }`}
              >
                {filter}

                <span
                  className={`text-[10px] ${
                    activeFilter === filter ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  ({counts[filter]})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* =========================================
            MOBILE MEDICINE CARDS
        ========================================= */}

        <div className="space-y-3 md:hidden">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => {
              const status = statusStyle(product.status);
              const StatusIcon = status.Icon;

              return (
                <article
                  key={product.name}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition active:scale-[0.99]"
                >
                  {/* PRODUCT INFORMATION */}
                  <div className="flex gap-3 p-3">
                    {/* MEDICINE IMAGE */}
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                      <Image
                        src={product.image}
                        alt={product.alt || product.name}
                        fill
                        sizes="96px"
                        className="object-contain p-2"
                      />
                    </div>

                    {/* PRODUCT DETAILS */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-900">{product.name}</h3>

                          <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-slate-500">
                            {product.genericName || product.category}
                          </p>
                        </div>

                        {/* STOCK BADGE */}
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold ${status.className}`}
                        >
                          <StatusIcon size={10} />

                          {status.mobileLabel}
                        </span>
                      </div>

                      {/* PRICE AND ENQUIRY */}
                      <div className="mt-3 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[10px] text-slate-400">MRP</p>

                          <p className="text-base font-extrabold text-slate-900">
                            ₹{product.mrp.toFixed(2)}
                          </p>
                        </div>

                        <a
                          href={createWhatsAppLink(product.name)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-[10px] font-bold text-white transition hover:bg-emerald-600"
                        >
                          <MessageCircle size={13} />
                          Whatsapp
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* EXTRA DETAILS */}
                  <div className="grid grid-cols-3 gap-x-4 gap-y-3 border-t border-slate-100 bg-slate-50/70 px-3 py-3">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                        Manufacturer
                      </p>

                      <p className="mt-1 text-[11px] font-semibold text-slate-700">
                        {product.manufacturer}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                        Pack Size
                      </p>

                      <p className="mt-1 text-[11px] font-semibold text-slate-700">
                        {product.pack}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                        Batch Number
                      </p>

                      <p className="mt-1 text-[11px] font-semibold text-slate-700">
                        {product.batch}
                      </p>
                    </div>

                    {hospitalMode && (
                      <>
                        <div>
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                            PTR
                          </p>

                          <p className="mt-1 text-[11px] font-semibold text-slate-700">
                            {product.ptr != null ? `₹${product.ptr.toFixed(2)}` : '—'}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                            PTC
                          </p>

                          <p className="mt-1 text-[11px] font-semibold text-slate-700">
                            {product.ptc != null ? `₹${product.ptc.toFixed(2)}` : '—'}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-14 text-center">
              <Package className="mx-auto mb-3 text-slate-300" size={36} />

              <p className="text-sm font-bold text-slate-700">No medicines found</p>

              <p className="mt-1 text-xs text-slate-400">Try another medicine name or filter.</p>
            </div>
          )}
        </div>

        {/* =========================================
            DESKTOP INVENTORY TABLE
        ========================================= */}

        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
          <div className="max-h-[520px] overflow-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-slate-100">
                <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="px-4 py-4">Medicine</th>

                  <th className="px-4 py-4">Manufacturer</th>

                  <th className="px-4 py-4">Batch</th>

                  <th className="px-4 py-4">Pack</th>

                  <th className="px-4 py-4">Status</th>

                  <th className="px-4 py-4 text-right">MRP (₹)</th>

                  {hospitalMode && (
                    <>
                      <th className="px-4 py-4 text-right">PTR (₹)</th>

                      <th className="px-4 py-4 text-right">PTC (₹)</th>
                    </>
                  )}

                  <th className="px-4 py-4 text-center">Enquiry</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map(product => {
                  const status = statusStyle(product.status);
                  const StatusIcon = status.Icon;

                  return (
                    <tr key={product.name} className="group transition hover:bg-teal-50/40">
                      {/* MEDICINE */}
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-white">
                            <Image
                              src={product.image}
                              alt={product.alt || product.name}
                              fill
                              sizes="48px"
                              className="object-contain p-1 transition duration-300 group-hover:scale-110"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-800">{product.name}</p>

                            <p className="mt-1 max-w-[220px] text-[11px] leading-4 text-slate-500">
                              {product.genericName || product.category}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* MANUFACTURER */}
                      <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                        {product.manufacturer}
                      </td>

                      {/* BATCH */}
                      <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                        {product.batch}
                      </td>

                      {/* PACK */}
                      <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                        {product.pack}
                      </td>

                      {/* STATUS */}
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-1 text-[11px] font-bold ${status.className}`}
                        >
                          <StatusIcon size={11} />
                          {product.status}
                        </span>
                      </td>

                      {/* MRP */}
                      <td className="px-4 py-3 text-right text-sm font-bold text-slate-800">
                        {product.mrp.toFixed(2)}
                      </td>

                      {/* PTR AND PTC */}
                      {hospitalMode && (
                        <>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-slate-600">
                            {product.ptr != null ? product.ptr.toFixed(2) : '—'}
                          </td>

                          <td className="px-4 py-3 text-right text-sm font-semibold text-slate-600">
                            {product.ptc != null ? product.ptc.toFixed(2) : '—'}
                          </td>
                        </>
                      )}

                      {/* WHATSAPP */}
                      <td className="px-3 py-3 text-center">
                        <a
                          href={createWhatsAppLink(product.name)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-500 px-3 py-2 text-[10px] font-bold text-white transition hover:bg-emerald-600"
                        >
                          <MessageCircle size={13} />
                          WhatsApp
                          <ArrowUpRight size={11} />
                        </a>
                      </td>
                    </tr>
                  );
                })}

                {/* EMPTY STATE */}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={hospitalMode ? 9 : 7} className="px-4 py-16 text-center">
                      <Package className="mx-auto mb-3 text-slate-300" size={32} />

                      <p className="text-sm font-semibold text-slate-700">No medicines found</p>

                      <p className="mt-1 text-xs text-slate-400">
                        Try another medicine name or filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* =========================================
            PRICE DISCLOSURE
        ========================================= */}

        <p className="mt-3 flex items-start gap-2 text-[10px] leading-5 text-slate-400">
          <AlertCircle size={13} className="mt-0.5 shrink-0" />

          <span>
            Prices are inclusive of applicable GST. Final price and availability may vary by batch.
            Availability must be confirmed by the pharmacist. MRP = Maximum Retail Price, PTR =
            Price to Retailer, PTC = Price to Consumer.
          </span>
        </p>

        {/* =========================================
            MEDICINE REQUEST FORM
        ========================================= */}

        <div className="mt-7 overflow-hidden rounded-2xl bg-[#0b6b63] p-5 shadow-lg sm:p-6">
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT CONTENT */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-teal-100">
                Medicine not listed?
              </p>

              <h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                Dawa request karein
              </h3>

              <p className="mt-2 max-w-md text-xs leading-5 text-teal-50/90">
                List mein nahi hai ya out of stock hai? Hum mangwa denge. Pharmacist aapko
                call/WhatsApp karenge.
              </p>
            </div>

            {/* REQUEST FORM */}
            <form
              onSubmit={handleRequest}
              className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
            >
              <input
                required
                value={requestName}
                onChange={e => setRequestName(e.target.value)}
                placeholder="Aapka naam"
                className="h-11 min-w-0 rounded-lg border border-white/20 bg-white px-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-teal-300"
              />

              <input
                required
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                value={requestMobile}
                onChange={e => setRequestMobile(e.target.value)}
                placeholder="Mobile number"
                className="h-11 min-w-0 rounded-lg border border-white/20 bg-white px-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-teal-300"
              />

              <input
                required
                value={requestMedicine}
                onChange={e => setRequestMedicine(e.target.value)}
                placeholder="Dawa ka naam"
                className="h-11 min-w-0 rounded-lg border border-white/20 bg-white px-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-teal-300 sm:col-span-2 lg:col-span-1"
              />

              <button
                type="submit"
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-xs font-bold text-white transition hover:bg-slate-800 active:scale-[0.99] sm:col-span-2 lg:col-span-3"
              >
                <MessageCircle size={15} />
                Request Bhejlein
              </button>
            </form>
          </div>
        </div>

        {/* =========================================
            FOOTER
        ========================================= */}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center text-[10px] text-slate-400">
          <Clock3 size={12} />

          <span>Stock information is subject to confirmation.</span>

          <span>·</span>

          <span>Contact us for latest availability.</span>
        </div>
      </div>
    </section>
  );
}
