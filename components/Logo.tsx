import Link from 'next/link';

type LogoProps = {
  dark?: boolean;
};

export function Logo({ dark = false }: LogoProps) {
  return (
    <Link
      href="#home"
      className="group inline-flex items-center gap-3"
      aria-label="Shri Shyam Medical Store home"
    >
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="15.5" y="2" width="11" height="38" rx="5.5" fill={dark ? '#33A979' : '#15803D'} />
        <rect x="2" y="15.5" width="38" height="11" rx="5.5" fill="#0F766E" />
        <path
          d="M26.5 15.5C26.5 18.9 24.05 21.5 20.53 24.08C17.38 26.39 15.5 28.53 15.5 31.5V25.85C15.5 22.78 17.2 20.15 20.23 17.73C22.8 15.67 24.57 14.3 26.5 12.8V15.5Z"
          fill="white"
        />
      </svg>
      <span className="text-left leading-none">
        <span
          className={`block font-semibold tracking-[-0.03em] ${dark ? 'text-white' : 'text-slate-950'}`}
        >
          Shri Shyam
        </span>
        <span
          className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.19em] ${dark ? 'text-emerald-200' : 'text-emerald-700'}`}
        >
          Medical Store
        </span>
      </span>
    </Link>
  );
}
