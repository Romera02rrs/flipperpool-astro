import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import pool3 from '../../assets/pool-3.jpg';
import { useDict } from '../../i18n/context';
import { EASE, SectionTag } from './shared';

export default function Testimonials() {
  const dict = useDict();
  const [active, setActive] = useState(0);
  const items = dict.testimonials.items;

  useEffect(() => {
    const id = setInterval(() => setActive((current) => (current + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [items.length]);

  const testimonial = items[active];

  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      {/* Fondo fijo tipo ventana */}
      <div
        className="absolute inset-0 bg-cover bg-fixed bg-center"
        style={{ backgroundImage: `url(${pool3.src})` }}
      />
      <div className="absolute inset-0 bg-abyss/80" />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-10">
        <SectionTag light>{dict.testimonials.tag}</SectionTag>

        {/* Comillas decorativas */}
        <span aria-hidden="true" className="font-display mt-8 block text-8xl leading-none text-sky/60">
          &ldquo;
        </span>

        <div className="relative min-h-[220px] md:min-h-[190px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <p className="font-display text-2xl leading-snug font-medium text-white italic md:text-4xl">
                {testimonial.quote}
              </p>
              <footer className="mt-8">
                <span className="block text-sm font-semibold tracking-[0.25em] text-sky uppercase">
                  {testimonial.author}
                </span>
                <span className="mt-1 block text-xs font-light tracking-[0.2em] text-white/60 uppercase">
                  {testimonial.project}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Selectores */}
        <div className="mt-10 flex justify-center gap-3">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`${dict.testimonials.dotAria} ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === active ? 'w-10 bg-sky' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
