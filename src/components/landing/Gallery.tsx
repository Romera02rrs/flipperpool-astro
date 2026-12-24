import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import pool1 from '../../assets/pool-1.jpg';
import pool2 from '../../assets/pool-2.jpg';
import pool3 from '../../assets/pool-3.jpg';
import pool4 from '../../assets/pool-4.jpg';
import pool5 from '../../assets/pool-5.jpg';
import { useDict } from '../../i18n/context';
import type { Dictionary } from '../../i18n';
import { EASE, Reveal, SectionTag } from './shared';

// La parte visual de cada obra; los textos viven en el diccionario (mismo orden)
const WORK_MEDIA = [
  { image: pool1, tall: true },
  { image: pool2, tall: false },
  { image: pool4, tall: true },
  { image: pool3, tall: false },
  { image: pool5, tall: true },
];

type Work = Dictionary['gallery']['works'][number] & (typeof WORK_MEDIA)[number];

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
  return (
    <motion.figure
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
      className="group relative mb-5 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl md:mb-6"
    >
      <img
        src={work.image.src}
        alt={`${dict.gallery.workAlt} ${work.title}, ${work.detail}`}
        width={work.image.width}
        height={work.image.height}
        loading="lazy"
        decoding="async"
        className={`w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110 ${
          work.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
        }`}
      />
      {/* Velo con datos de la obra */}
      <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-abyss/85 via-abyss/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
        <span className="translate-y-4 text-[11px] font-medium tracking-[0.3em] text-sky uppercase transition-transform duration-500 group-hover:translate-y-0">
          {work.detail}
        </span>
        <span className="font-display mt-1 translate-y-4 text-2xl font-medium text-white transition-transform delay-75 duration-500 group-hover:translate-y-0 md:text-3xl">
          {work.title}
        </span>
      </figcaption>
      {/* Esquina decorativa */}
      <span className="absolute top-4 right-4 flex h-10 w-10 -translate-y-2 items-center justify-center rounded-full bg-sky text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </motion.figure>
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
    'group absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-sky hover:text-ink hover:border-sky md:h-14 md:w-14';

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
      className="fixed inset-0 z-[60] flex items-center justify-center bg-abyss/95 backdrop-blur-md"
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
        className={`${arrowClasses} left-3 md:left-8`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5m6-6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Imagen + pie */}
      <div
        className="flex max-h-[86svh] w-full max-w-5xl flex-col items-center px-16 md:px-28"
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
            className="flex min-h-0 flex-col items-center"
          >
            <img
              src={work.image.src}
              alt={`${dict.gallery.workAlt} ${work.title}, ${work.detail}`}
              className="min-h-0 max-h-[68svh] w-auto max-w-full rounded-2xl object-contain shadow-2xl shadow-black/50"
            />
            <figcaption className="mt-5 text-center">
              <span className="font-display block text-2xl font-medium text-white md:text-3xl">
                {work.title}
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-[0.3em] text-sky uppercase">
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
        className={`${arrowClasses} right-3 md:right-8`}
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

  const works: Work[] = dict.gallery.works.map((text, i) => ({ ...text, ...WORK_MEDIA[i] }));

  return (
    <section id="obras" className="relative bg-paper pb-24 md:pb-32">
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

        <div className="columns-1 gap-5 sm:columns-2 md:gap-6 lg:columns-3">
          {works.map((work, i) => (
            <WorkCard key={work.title} work={work} index={i} onOpen={() => setActive(i)} />
          ))}

          {/* Tarjeta CTA dentro del muro */}
          <motion.a
            href="#contacto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="group mb-5 flex aspect-[4/3] break-inside-avoid flex-col items-center justify-center gap-4 rounded-2xl border border-deep/20 bg-mist text-center transition-colors duration-500 hover:bg-deep md:mb-6"
          >
            <span className="font-display px-8 text-3xl font-medium text-deep transition-colors duration-500 group-hover:text-white">
              {dict.gallery.ctaTitle}
            </span>
            <span className="flex items-center gap-2 text-xs font-medium tracking-[0.3em] text-ink/60 uppercase transition-colors duration-500 group-hover:text-sky">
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
