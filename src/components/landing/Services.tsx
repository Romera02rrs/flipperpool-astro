import { motion } from 'framer-motion';
import pool2 from '../../assets/pool-2.jpg';
import pool3 from '../../assets/pool-3.jpg';
import pool5 from '../../assets/pool-5.jpg';
import { useDict } from '../../i18n/context';
import { EASE, Reveal, SectionTag, WaveDivider } from './shared';

const IMAGES = [pool2, pool3, pool5];
const NUMBERS = ['01', '02', '03'];

export default function Services() {
  const dict = useDict();

  return (
    <section id="servicios" className="relative overflow-x-clip bg-ink">
      <WaveDivider fill="var(--color-mist)" flip className="-mb-px" />

      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 md:px-10 md:py-32">
        <div className="mb-16 text-center md:mb-24">
          <SectionTag light>{dict.services.tag}</SectionTag>
          <Reveal delay={0.1}>
            <h2 className="font-display mx-auto mt-6 max-w-3xl text-4xl leading-[1.05] font-medium text-white md:text-6xl">
              {dict.services.headingBefore}
              <em className="text-sky">{dict.services.headingEm}</em>
              {dict.services.headingAfter}
            </h2>
          </Reveal>
        </div>

        <div className="space-y-20 md:space-y-28">
          {dict.services.items.map((service, i) => {
            const reversed = i % 2 === 1;
            const image = IMAGES[i];
            const number = NUMBERS[i];
            return (
              <div
                key={number}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
                  reversed ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Imagen: padding interno reserva espacio al marco decorativo
                    para que no se salga del viewport en móvil */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1, ease: EASE }}
                  className="group relative p-3 md:p-4"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-3xl border border-sky/25 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2 ${
                      reversed
                        ? 'translate-x-1.5 -translate-y-1.5 md:translate-x-3 md:-translate-y-3'
                        : '-translate-x-1.5 translate-y-1.5 md:-translate-x-3 md:translate-y-3'
                    }`}
                  />
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-abyss">
                    <img
                      src={image.src}
                      alt={service.imgAlt}
                      width={image.width}
                      height={image.height}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-abyss/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                    <span className="font-display absolute bottom-4 left-6 text-7xl font-semibold text-white/25 md:text-8xl">
                      {number}
                    </span>
                  </div>
                </motion.div>

                {/* Texto: mismo inset horizontal que la foto en móvil
                    para que no quede más apretado que la imagen */}
                <div className="px-3 md:px-4 lg:px-0">
                  <Reveal delay={0.15}>
                    <span className="text-xs font-medium tracking-[0.4em] text-sky uppercase">
                      {dict.services.serviceLabel} {number}
                    </span>
                    <h3 className="font-display mt-4 text-3xl font-medium text-white md:text-5xl">
                      {service.title}
                    </h3>
                  </Reveal>
                  <Reveal delay={0.25}>
                    <p className="mt-6 max-w-lg text-base leading-relaxed font-light text-white/70 md:text-lg">
                      {service.description}
                    </p>
                  </Reveal>
                  <Reveal delay={0.35}>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-sky/30 px-5 py-2 text-xs font-medium tracking-[0.15em] text-sky uppercase transition-colors duration-300 hover:bg-sky hover:text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <WaveDivider fill="var(--color-paper)" className="-mt-px rotate-0" />
    </section>
  );
}
