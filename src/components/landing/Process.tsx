import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useDict } from '../../i18n/context';
import { Reveal, SectionTag } from './shared';

const NUMERALS = ['I', 'II', 'III', 'IV', 'V'];

export default function Process() {
  const dict = useDict();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  return (
    <section id="proceso" className="relative overflow-hidden bg-paper py-24 md:py-32">
      {/* Burbujas decorativas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute top-24 left-[8%] h-40 w-40 rounded-full bg-sky/15 blur-2xl" />
        <div className="animate-float absolute right-[6%] bottom-40 h-56 w-56 rounded-full bg-deep/10 blur-3xl [animation-delay:2s]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 md:px-10">
        <div className="mb-16 text-center md:mb-24">
          <SectionTag>{dict.process.tag}</SectionTag>
          <Reveal delay={0.1}>
            <h2 className="font-display mx-auto mt-6 max-w-2xl text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
              {dict.process.headingBefore}
              <em className="text-deep">{dict.process.headingEm}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-base font-light text-ink/60 md:text-lg">
              {dict.process.subtitle}
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative">
          {/* Línea vertical que se dibuja con el scroll */}
          <div className="absolute top-0 bottom-0 left-6 w-px bg-deep/15 md:left-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute top-0 bottom-0 left-6 w-px origin-top bg-gradient-to-b from-sky to-deep md:left-1/2"
          />

          <div className="space-y-14 md:space-y-20">
            {dict.process.steps.map((step, i) => {
              const right = i % 2 === 1;
              const numeral = NUMERALS[i];
              return (
                <div
                  key={numeral}
                  className={`relative flex items-start gap-8 pl-16 md:w-1/2 md:gap-0 md:pl-0 ${
                    right
                      ? 'md:ml-auto md:pl-14 md:text-left'
                      : 'md:mr-auto md:pr-14 md:text-right'
                  }`}
                >
                  {/* Nodo */}
                  <div
                    className={`absolute top-1 left-6 -translate-x-1/2 md:top-2 ${
                      right ? 'md:left-0' : 'md:left-full'
                    }`}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="relative flex h-12 w-12 items-center justify-center rounded-full border border-deep/30 bg-paper shadow-lg shadow-deep/10"
                    >
                      <span className="font-display text-lg font-semibold text-deep">
                        {numeral}
                      </span>
                      <span className="animate-ripple absolute inset-0 rounded-full border border-deep/40" />
                    </motion.div>
                  </div>

                  <Reveal delay={0.1} className="w-full">
                    <h3 className="font-display text-2xl font-medium text-ink md:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed font-light text-ink/65 md:text-base">
                      {step.description}
                    </p>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
