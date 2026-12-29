import { useEffect, useState } from 'react';
import gresite from '../../assets/gresite.svg';
import { BUSINESS } from '../../business';
import { useDict } from '../../i18n/context';
import { SectionTag } from './shared';

export default function Testimonials() {
  const { tag, dotAria, source, note, linkLabel, items } = useDict().testimonials;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive((current) => (current + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [items.length, paused, active]);

  return (
    <section
      id="resenas"
      data-dark="0"
      className="relative overflow-hidden bg-abyss py-28 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Gresite: se ve en los bordes y se apaga hacia el centro, donde va el texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-center [mask-image:radial-gradient(ellipse_62%_70%_at_center,rgb(0_0_0/0.16)_30%,black_110%)]"
        style={{ backgroundImage: `url("${gresite.src}")` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_75%_at_center,color-mix(in_srgb,var(--color-deep)_27%,transparent),transparent)]"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-10">
        <SectionTag light>{tag}</SectionTag>

        <span aria-hidden="true" className="font-display mt-8 block text-8xl leading-none text-sky/60">
          &ldquo;
        </span>

        {/* Todas apiladas en la misma celda: la altura no salta al cambiar de reseña */}
        <div className="grid items-center">
          {items.map((quote, i) => (
            <blockquote
              key={quote}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 transition-[opacity,translate,visibility] duration-700 ${
                i === active ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-6 opacity-0'
              }`}
            >
              <p className="font-display text-2xl leading-snug font-medium text-white italic md:text-4xl">
                {quote}
              </p>
              <footer className="mt-8 text-sm font-semibold tracking-[0.25em] text-sky uppercase">
                {source}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Selectores: punto pequeño, zona táctil de 24 px o más */}
        <div className="mt-8 flex justify-center gap-1">
          {items.map((quote, i) => (
            <button
              key={quote}
              onClick={() => setActive(i)}
              aria-label={`${dotAria} ${i + 1}`}
              aria-current={i === active}
              className="group flex h-8 min-w-6 cursor-pointer items-center justify-center px-1"
            >
              <span
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === active ? 'w-10 bg-sky' : 'w-2 bg-white/40 group-hover:bg-white/70'
                }`}
              />
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm font-light text-white/70">
          {note}{' '}
          <a
            href={BUSINESS.googleProfile}
            target="_blank"
            rel="noopener"
            className="text-sky underline underline-offset-4"
          >
            {linkLabel}
          </a>
        </p>
      </div>
    </section>
  );
}
