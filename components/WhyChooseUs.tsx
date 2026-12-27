import { ArrowUpRight, Check, MessageCircle, Package, PhoneCall } from 'lucide-react';
import { createWhatsAppLink } from '@/lib/whatsapp';

const reasons = [
  { icon: MessageCircle, label: 'Convenient WhatsApp ordering' },
  { icon: Check, label: 'Customer-focused service' },
  { icon: Package, label: 'Healthcare essentials' },
  { icon: PhoneCall, label: 'Easy store contact' },
];

export function WhyChooseUs() {
  return (
    <section className="bg-emerald-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24 lg:px-10 lg:py-28">
        <div>
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-dot" /> Why Shri Shyam
          </div>
          <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
            A little more care in every interaction.
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-emerald-100/70">
            Whether you are checking availability or looking for everyday essentials, our goal is to
            keep the experience clear, helpful and close to home.
          </p>
          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-emerald-300 transition-colors hover:text-white"
          >
            Start an enquiry <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, label }, index) => (
            <div
              key={label}
              className="flex min-h-[132px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition-colors hover:border-emerald-400/40 hover:bg-white/10 sm:min-h-[158px] sm:p-6"
            >
              <span className="text-xs font-bold tracking-[0.16em] text-emerald-300">
                0{index + 1}
              </span>
              <div className="flex items-end justify-between gap-3">
                <span className="max-w-[150px] text-base font-semibold leading-6 text-white">
                  {label}
                </span>
                <Icon size={22} className="text-emerald-300" strokeWidth={1.8} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
