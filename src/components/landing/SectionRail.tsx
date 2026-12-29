import { useEffect, useRef, useState } from 'react';
import { useDict } from '../../i18n/context';

const CONTACT = 'contacto';

/**
 * Línea vertical con un punto por sección, a la izquierda de la pantalla. Cabe en el margen de la
 * página a partir de 768 px; en móvil no hay sitio y no se muestra.
 * Los fondos oscuros se marcan con `data-dark` (el valor son los px claros de las olas de arriba y de abajo):
 * cada punto toma el color que se lee sobre lo que tiene detrás.
 */
export default function SectionRail() {
  const { sections: names, sectionsAria } = useDict().nav;
  const sections = Object.entries(names);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState('inicio');
  const [onDark, setOnDark] = useState('1'.repeat(sections.length)); // un «1» por cada punto sobre fondo oscuro

  useEffect(() => {
    const dots = [...list.current!.children];
    const targets = dots.map((dot) => document.getElementById((dot as HTMLElement).dataset.section!));
    const darkAreas = [...document.querySelectorAll<HTMLElement>('[data-dark]')];
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!list.current?.getClientRects().length) return; // oculta en móvil
      const middle = window.innerHeight / 2;
      const current = targets.findLast((target) => target && target.getBoundingClientRect().top <= middle);
      if (current) setActive(current.id);

      const dark = darkAreas.map((area) => {
        const { top, bottom } = area.getBoundingClientRect();
        const [waveTop, waveBottom = 0] = area.dataset.dark!.split(' ').map(Number);
        return [top + waveTop, bottom - waveBottom];
      });
      setOnDark(
        dots
          .map((dot) => {
            const { top, height } = dot.getBoundingClientRect();
            const y = top + height / 2;
            return dark.some(([from, to]) => y >= from && y < to) ? '1' : '0';
          })
          .join(''),
      );
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <nav
      aria-label={sectionsAria}
      className="fixed top-1/2 -left-1 z-30 hidden -translate-y-1/2 md:block min-[1400px]:left-4"
    >
      <ol ref={list}>
        {sections.map(([id, label], i) => {
          const dark = onDark[i] === '1';
          const current = id === active;
          const color = dark ? 'bg-white' : 'bg-deep';
          return (
            <li key={id} data-section={id} className={`relative w-10 ${id === CONTACT ? 'h-11' : 'h-7'}`}>
              {i < sections.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 left-1/2 h-9 w-px -translate-x-1/2 opacity-40 transition-colors duration-300 ${color}`}
                />
              )}
              <a
                href={`#${id}`}
                aria-current={current ? 'location' : undefined}
                className="group relative flex h-full w-full items-center justify-center outline-none"
              >
                {id === CONTACT ? (
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 group-focus-visible:ring-4 ${
                      dark ? 'bg-sky text-ink ring-sky/35' : 'bg-deep text-white ring-deep/25'
                    } ${current ? 'ring-4' : ''}`}
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                ) : (
                  <span
                    className={`rounded-full transition-all duration-300 group-focus-visible:ring-4 ${
                      dark ? 'ring-white/35' : 'ring-deep/25'
                    } ${color} ${current ? 'h-3 w-3 ring-4' : 'h-2 w-2 group-hover:h-3 group-hover:w-3'}`}
                  />
                )}
                <span className="pointer-events-none absolute left-full -translate-x-1 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap text-ink opacity-0 shadow-[0_4px_20px_rgba(6,41,78,0.25)] transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:translate-x-1 group-focus-visible:opacity-100">
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
