import garden from '../../assets/simulator/farmhouse-thumb.webp';
import preview from '../../assets/simulator/preview.webp';
import type { LocaleCode } from '../../i18n';
import { useDict } from '../../i18n/context';
import { SIMULATOR_ROUTES } from '../../i18n/simulator-routes';
import { Reveal, SectionTag, WaveDivider } from './shared';

/** Invitación al simulador. La imagen está hecha con él: el jardín de ejemplo, antes y después. */
export default function SimulatorTeaser() {
  const dict = useDict();
  const t = dict.simulator;
  const href = SIMULATOR_ROUTES[dict.lang as LocaleCode];
  const label = 'rounded-full bg-white/95 px-2 py-0.5 text-xs font-medium text-ink shadow-sm md:px-3 md:py-1 md:text-sm';

  return (
    <section id="simulador" className="relative overflow-x-clip bg-mist">
      <WaveDivider fill="var(--color-paper)" flip />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <SectionTag>{t.tag}</SectionTag>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
              {t.headingBefore}
              <em className="text-deep">{t.headingEm}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{t.body}</p>
            <a
              href={href}
              className="mt-8 inline-block rounded-full bg-deep px-9 py-4 text-center text-sm font-semibold tracking-[0.15em] text-white uppercase transition-colors duration-300 hover:bg-ink"
            >
              {t.cta}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          {/* El botón ya lleva al mismo sitio: con teclado o lector de pantalla no hace falta repetirlo */}
          <a href={href} tabIndex={-1} aria-hidden="true" className="relative block">
            <img
              src={preview.src}
              alt=""
              width={preview.width}
              height={preview.height}
              loading="lazy"
              decoding="async"
              className="w-full rounded-2xl shadow-xl shadow-ink/15"
            />
            <span className={`absolute top-3 right-3 md:top-4 md:right-4 ${label}`}>{t.after}</span>
            <span className="absolute top-3 left-3 w-[34%] md:top-4 md:left-4">
              <img
                src={garden.src}
                alt=""
                width={garden.width}
                height={garden.height}
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl border-4 border-white shadow-lg shadow-ink/25"
              />
              <span className={`absolute bottom-2 left-2 md:bottom-2.5 md:left-2.5 ${label}`}>{t.before}</span>
            </span>
          </a>
        </Reveal>
      </div>
      <WaveDivider fill="var(--color-paper)" />
    </section>
  );
}
