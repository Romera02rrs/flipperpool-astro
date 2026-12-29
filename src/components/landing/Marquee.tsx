import { useDict } from '../../i18n/context';

export default function Marquee() {
  const dict = useDict();

  const row = dict.marquee.map((item, i) => (
    <span key={i} className="mx-6 flex items-center gap-6 md:mx-8 md:gap-8">
      <span className="font-display text-2xl font-medium whitespace-nowrap text-white/90 italic md:text-3xl">
        {item}
      </span>
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-sky" aria-hidden="true">
        <path d="M12 2c2 4 8 6 8 12a8 8 0 1 1-16 0c0-6 6-8 8-12z" />
      </svg>
    </span>
  ));

  return (
    <div data-dark="0" className="relative z-10 overflow-hidden bg-deep py-5 md:py-6" aria-hidden="true">
      <div className="animate-marquee flex w-max">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}
