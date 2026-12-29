import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDict } from '../../i18n/context';
import type { Dictionary } from '../../i18n';
import { fullPhoto, photo, type PhotoId } from '../../photos';
import { EASE, Reveal, SectionTag } from './shared';

type Work = Dictionary['gallery']['works'][number];

// Hueco de cada foto en el mosaico (`.mosaic` en global.css) y parte que se ve al recortarla.
// `sizes` cuenta con el recorte: en una pieza vertical la foto se pinta más ancha que la pieza.
const BIG = '(min-width: 1280px) 670px, (min-width: 1024px) 50vw, (min-width: 640px) 92vw, 60vw';
const SMALL = '(min-width: 1280px) 350px, (min-width: 1024px) 27vw, (min-width: 640px) 46vw, 40vw';
const TILES: Record<PhotoId, { area: string; position: string; sizes: string }> = {
  'piscina-vistas-denia': { area: 'a', position: '50% 50%', sizes: BIG },
  'piscina-con-spa': { area: 'b', position: '82% 50%', sizes: BIG },
  'piscina-jardin-cesped': { area: 'c', position: '50% 50%', sizes: BIG },
  'piscina-borde-infinito-mar': { area: 'd', position: '50% 42%', sizes: BIG },
  'piscina-cascada-muro-piedra': { area: 'e', position: '50% 60%', sizes: BIG },
  'piscina-moderna-playa': { area: 'f', position: '62% 50%', sizes: BIG },
  'piscina-palmeras-mosaico': { area: 'g', position: '38% 50%', sizes: BIG },
  'piscina-desbordante-olivo': { area: 'h', position: '50% 45%', sizes: BIG },
  'piscina-gresite-tortuga': { area: 'i', position: '50% 62%', sizes: BIG },
  'piscina-casa-de-campo': { area: 'j', position: '50% 60%', sizes: SMALL },
};

function WorkCard({
  work,
  index,
  onOpen,
}: {
  work: Work;
  index: number;
  onOpen: () => void;
}) {
  const dict = useDict();
  const tile = TILES[work.photo];
  return (
    <motion.div
      style={{ gridArea: tile.area }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease: EASE }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      aria-label={`${dict.gallery.openAria} ${work.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl"
    >
      <img
        {...photo(work.photo)}
        sizes={tile.sizes}
        style={{ objectPosition: tile.position }}
        alt={work.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
      />
      {/* Velo con datos de la obra */}
      <div className="absolute inset-0 flex flex-col justify-end [text-shadow:0_1px_10px_rgb(2_18_38/0.9)] bg-gradient-to-t from-abyss/85 via-abyss/20 to-transparent p-3.5 opacity-0 sm:p-6 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
        <span className="hidden translate-y-4 text-[11px] sm:block [@media(hover:none)]:translate-y-0 font-medium tracking-[0.12em] xl:tracking-[0.25em] text-sky uppercase transition-transform duration-500 group-hover:translate-y-0">
          {work.detail}
        </span>
        <span className="font-display mt-1 translate-y-4 [@media(hover:none)]:translate-y-0 text-lg leading-tight font-medium text-white sm:text-2xl transition-transform delay-75 duration-500 group-hover:translate-y-0">
          {work.title}
        </span>
      </div>
      {/* Esquina decorativa */}
      <span className="absolute top-4 right-4 flex h-10 w-10 -translate-y-2 items-center justify-center rounded-full bg-sky text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </motion.div>
  );
}

function Lightbox({
  works,
  index,
  onClose,
  onNavigate,
}: {
  works: Work[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const dict = useDict();
  const [direction, setDirection] = useState(0);
  const work = works[index];
  const { preview, ...full } = fullPhoto(work.photo);
  // Entera y tan grande como quepa, sin pasar nunca de su resolución original
  const fit = `min(100vw - 1.5rem, (100svh - var(--chrome)) * ${full.width / full.height}, ${full.width}px)`;

  const prev = useCallback(() => {
    setDirection(-1);
    onNavigate((index - 1 + works.length) % works.length);
  }, [index, onNavigate, works.length]);

  const next = useCallback(() => {
    setDirection(1);
    onNavigate((index + 1) % works.length);
  }, [index, onNavigate, works.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  const arrowClasses =
    'group absolute bottom-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-abyss/50 text-white backdrop-blur-md transition-all duration-300 hover:bg-sky hover:text-ink hover:border-sky lg:top-1/2 lg:bottom-auto lg:h-14 lg:w-14 lg:-translate-y-1/2 [@media(max-height:500px)]:top-1/2 [@media(max-height:500px)]:bottom-auto [@media(max-height:500px)]:-translate-y-1/2';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${dict.gallery.dialogAria} ${work.title}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-abyss/95 backdrop-blur-md [--chrome:11rem] [@media(max-height:500px)]:[--chrome:4.5rem]"
    >
      {/* Cerrar */}
      <button
        onClick={onClose}
        aria-label={dict.gallery.closeAria}
        className="absolute top-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:border-sky hover:bg-sky hover:text-ink"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
        </svg>
      </button>

      {/* Contador */}
      <span className="font-display absolute top-7 left-6 text-lg text-white/70 md:left-10">
        <span className="text-3xl font-medium text-white">{String(index + 1).padStart(2, '0')}</span>
        {' / '}
        {String(works.length).padStart(2, '0')}
      </span>

      {/* Flecha anterior */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        aria-label={dict.gallery.prevAria}
        className={`${arrowClasses} left-4 lg:left-6`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5m6-6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Imagen + pie */}
      <div
        className="flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.figure
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 80, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -80, scale: 0.96 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col items-center"
          >
            <img
              {...full}
              alt={work.alt}
              style={{
                width: `calc(${fit})`,
                aspectRatio: full.width / full.height,
                backgroundImage: `url(${preview})`,
              }}
              className="h-auto max-w-none rounded-xl bg-cover shadow-2xl shadow-black/50"
            />
            <figcaption className="mt-3 h-14 px-20 text-center [@media(max-height:500px)]:mt-2 [@media(max-height:500px)]:h-7">
              <span className="font-display block text-xl leading-tight font-medium text-white md:text-2xl">
                {work.title}
              </span>
              <span className="mt-1 block [@media(max-height:500px)]:hidden text-[10px] font-medium tracking-[0.15em] text-sky uppercase md:text-[11px] md:tracking-[0.3em]">
                {work.detail}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Flecha siguiente */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        aria-label={dict.gallery.nextAria}
        className={`${arrowClasses} right-4 lg:right-6`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </motion.div>
  );
}

export default function Gallery() {
  const dict = useDict();
  const [active, setActive] = useState<number | null>(null);

  const { works } = dict.gallery;

  return (
    <section id="obras" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <SectionTag>{dict.gallery.tag}</SectionTag>
            <Reveal delay={0.1}>
              <h2 className="font-display mt-6 max-w-xl text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
                {dict.gallery.headingBefore}
                <em className="text-deep">{dict.gallery.headingEm}</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-base font-light text-ink/60">{dict.gallery.subtitle}</p>
          </Reveal>
        </div>

        <div className="mosaic">
          {works.map((work, i) => (
            <WorkCard key={work.title} work={work} index={i} onOpen={() => setActive(i)} />
          ))}

          {/* Tarjeta CTA dentro del muro */}
          <motion.a
            href="#contacto"
            style={{ gridArea: 'k' }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-deep/20 bg-mist p-4 text-center transition-colors duration-500 hover:bg-deep"
          >
            <span className="font-display text-2xl leading-tight font-medium text-deep transition-colors duration-500 group-hover:text-white">
              {dict.gallery.ctaTitle}
            </span>
            <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-ink/60 uppercase transition-colors duration-500 group-hover:text-sky">
              {dict.gallery.ctaLabel}
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.a>
        </div>
      </div>

      {/* Modal con carrusel de obras */}
      <AnimatePresence>
        {active !== null && (
          <Lightbox works={works} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
        )}
      </AnimatePresence>
    </section>
  );
}
