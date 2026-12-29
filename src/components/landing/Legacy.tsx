import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useDict } from '../../i18n/context';
import { photo, type PhotoId } from '../../photos';
import { Counter, Reveal, SectionTag } from './shared';

export default function Legacy() {
  const dict = useDict();
  const altOf = (id: PhotoId) => dict.gallery.works.find((w) => w.photo === id)!.alt;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yFast = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const ySlow = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="legado" ref={ref} className="relative overflow-hidden bg-paper py-24 md:py-36">
      {/* Marca de agua tipográfica */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 text-[26vw] leading-none font-semibold whitespace-nowrap text-deep/[0.04] select-none"
      >
        1991
      </span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-2 lg:gap-24">
        {/* Collage de imágenes con parallax */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <motion.div style={{ y: ySlow }} className="relative z-10 w-[72%]">
            <div className="overflow-hidden rounded-t-[10rem] rounded-b-2xl shadow-2xl shadow-deep/20">
              <img
                {...photo('piscina-jardin-cesped')}
                sizes="(min-width: 1024px) 420px, 60vw"
                alt={altOf('piscina-jardin-cesped')}
                className="aspect-[3/4.4] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
          <motion.div style={{ y: yFast }} className="absolute right-0 bottom-[-8%] z-20 w-[46%]">
            <div className="overflow-hidden rounded-2xl border-8 border-paper shadow-2xl shadow-deep/25">
              <img
                {...photo('piscina-cascada-muro-piedra')}
                sizes="(min-width: 1024px) 480px, 40vw"
                alt={altOf('piscina-cascada-muro-piedra')}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
          {/* Adorno de círculos */}
          <div aria-hidden="true" className="absolute -top-8 -left-8 z-0">
            <div className="h-28 w-28 rounded-full border border-sky/60" />
            <div className="animate-ripple absolute inset-0 rounded-full border border-sky/60" />
          </div>
        </div>

        {/* Texto */}
        <div>
          <SectionTag>{dict.legacy.tag}</SectionTag>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
              {dict.legacy.headingBefore}
              <em className="text-deep">{dict.legacy.headingEm}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-base leading-relaxed font-light text-ink/70 md:text-lg">
              {dict.legacy.p1}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-4 text-base leading-relaxed font-light text-ink/70 md:text-lg">
              {dict.legacy.p2}
            </p>
          </Reveal>

          {/* Estadísticas */}
          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {dict.legacy.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.35 + i * 0.1}>
                <div className="border-l-2 border-sky pl-4">
                  <span className="font-display block text-4xl font-semibold text-deep md:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="mt-1 block text-xs font-medium tracking-[0.18em] text-ink/60 uppercase">
                    {stat.label}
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
