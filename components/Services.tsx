import { FileText, HeartPulse, MessageCircle, PackageCheck } from 'lucide-react';

const services = [
  {
    number: '01',
    icon: HeartPulse,
    title: 'Medicines enquiry',
    description: 'Ask about a medicine or everyday healthcare essential before you visit.',
  },
  {
    number: '02',
    icon: PackageCheck,
    title: 'Healthcare essentials',
    description: 'Explore practical products for personal care, hygiene and home wellbeing.',
  },
  {
    number: '03',
    icon: FileText,
    title: 'Prescription enquiry',
    description: 'Share your query with our team. Prescription requirements always apply.',
  },
  {
    number: '04',
    icon: MessageCircle,
    title: 'WhatsApp ordering',
    description: 'Send a quick message and enjoy a more convenient way to enquire.',
  },
];

export function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> How we can help
          </div>
          <h2 className="section-heading mt-5">Simple support for everyday health.</h2>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ number, icon: Icon, title, description }) => (
            <div
              key={title}
              className="service-card bg-white p-7 transition-colors hover:bg-emerald-50/50 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-bold tracking-[0.16em] text-emerald-700">
                  {number}
                </span>
                <Icon size={23} className="text-emerald-700" strokeWidth={1.8} />
              </div>
              <h3 className="mt-16 text-lg font-bold tracking-tight text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
