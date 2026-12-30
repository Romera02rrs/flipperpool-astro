import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import periodico600 from '../../assets/periodico-600.webp';
import periodico from '../../assets/periodico-840.webp';
import { useDict } from '../../i18n/context';
import { EASE, Reveal, SectionTag } from './shared';

/** Trozo de cinta adhesiva decorativa sobre el recorte. */
function Tape({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute z-20 h-7 w-24 bg-sky/50 shadow-sm backdrop-blur-[1px] ${className}`}
      style={{ clipPath: 'polygon(2% 0, 98% 4%, 100% 96%, 0 100%)' }}
    />
  );
}

export default function Archive() {
  const dict = useDict();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const clippingY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="hemeroteca" ref={ref} className="relative overflow-hidden bg-mist py-24 md:py-32">
      {/* Marca de agua de hemeroteca */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 text-[20vw] leading-none font-semibold whitespace-nowrap text-deep/[0.05] italic select-none"
      >
        {dict.archive.watermark}
      </span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Recorte de periódico */}
        <motion.div style={{ y: clippingY }} className="relative mx-auto w-full max-w-md">
          <motion.figure
            initial={{ opacity: 0, y: 60, rotate: -7 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2.5 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.1, ease: EASE }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative rounded-sm bg-[#f3efe4] p-3 shadow-[0_30px_60px_-15px_rgba(6,41,78,0.35)] md:p-4"
          >
            <Tape className="-top-3 left-8 -rotate-12" />
            <Tape className="-right-2 bottom-16 rotate-[80deg] sm:-right-6" />
            <img
              src={periodico.src}
              srcSet={`${periodico600.src} 600w, ${periodico.src} 840w`}
              sizes="(min-width: 480px) 416px, 50vw"
              alt={dict.archive.imgAlt}
              width={periodico.width}
              height={periodico.height}
              loading="lazy"
              decoding="async"
              className="w-full rounded-[2px] sepia-[0.15]"
            />
            <figcaption className="flex items-baseline justify-between px-1 pt-3 pb-1">
              <span className="font-display text-lg text-ink/80 italic">
                {dict.archive.caption}
              </span>
              <span className="text-[11px] font-medium tracking-[0.3em] text-deep uppercase">
                {dict.archive.date}
              </span>
            </figcaption>
          </motion.figure>

          {/* Sello circular sobre el recorte */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 12 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.5 }}
            className="absolute -top-6 right-0 z-30 flex h-20 w-20 items-center justify-center rounded-full border-2 border-deep/70 bg-paper/90 text-center shadow-lg sm:-top-8 sm:-right-4 sm:h-24 sm:w-24 md:-right-10 md:h-28 md:w-28"
          >
            <span className="font-display text-sm leading-tight font-semibold text-deep uppercase">
              {dict.archive.stampLine1}
              <br />
              {dict.archive.stampLine2}
            </span>
          </motion.div>
        </motion.div>

        {/* Historia */}
        <div>
          <SectionTag>{dict.archive.tag}</SectionTag>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
              {dict.archive.headingBefore}
              <em className="text-deep">{dict.archive.headingEm}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-base leading-relaxed font-light text-ink/70 md:text-lg">
              {dict.archive.p1}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-4 max-w-xl text-base leading-relaxed font-light text-ink/70 md:text-lg">
              {dict.archive.p2}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {dict.archive.facts.map((fact, i) => (
              <Reveal key={fact.label} delay={0.35 + i * 0.1}>
                <div className="border-t-2 border-deep/20 pt-4">
                  <span className="block text-[11px] font-medium tracking-[0.25em] text-ink/70 uppercase">
                    {fact.label}
                  </span>
                  <span className="font-display mt-1 block text-xl font-semibold text-deep">
                    {fact.value}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
