import { ArrowUpRight, BadgeCheck, HeartHandshake, MapPin } from 'lucide-react';

const highlights = [
  {
    icon: HeartHandshake,
    title: 'Friendly guidance',
    description: 'Customer-first help when you need to make an enquiry.',
  },
  {
    icon: BadgeCheck,
    title: 'Everyday essentials',
    description: 'A considered range of products for home and personal care.',
  },
  {
    icon: MapPin,
    title: 'Right in Bihar Sharif',
    description: 'A convenient local pharmacy for your everyday needs.',
  },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-24 lg:px-10">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> About the store
          </div>
          <h2 className="section-heading mt-5 max-w-md">A familiar place for everyday care.</h2>
          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition-colors hover:text-emerald-900"
          >
            Find us in Bihar Sharif <ArrowUpRight size={16} />
          </a>
        </div>
        <div>
          <p className="max-w-2xl text-xl font-medium leading-9 tracking-[-0.02em] text-slate-700 sm:text-2xl">
            Shri Shyam Medical Store is a local medical store located in Bihar Sharif, Bihar,
            dedicated to providing convenient access to medicines and everyday healthcare
            essentials.
          </p>
          <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-slate-200 pt-8 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-base font-bold tracking-tight text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
