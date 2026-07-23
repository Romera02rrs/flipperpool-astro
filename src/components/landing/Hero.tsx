import { motion, useScroll, useTransform } from 'framer-motion';
import poolDark from '../../assets/hero-image-2.png';
import heroVideo from '../../assets/ai-video.mp4';
import { useDict } from '../../i18n/context';
import { EASE, StaggeredTitle } from './shared';

export default function Hero() {
  const dict = useDict();
  // scrollY de página (hero arriba del todo): más estable que target+ViewTimeline,
  // que con offset "exit" puede remapar el progreso y hacer que el fade "vuelva".
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 1200], [0, 160]);
  const contentY = useTransform(scrollY, [0, 1000], [0, 120]);
  // Tercer keyframe en 0: una vez desvanecido, se queda invisible
  const contentOpacity = useTransform(scrollY, [0, 700, 1000], [1, 0, 0]);
  const indicatorOpacity = useTransform(scrollY, [0, 450], [1, 0]);

  return (
    <section id="inicio" className="relative h-svh min-h-[620px] overflow-hidden">
      {/* Vídeo de fondo con parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 will-change-transform">
        <video
          className="h-[115%] w-full object-cover"
          src={heroVideo}
          poster={poolDark.src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      </motion.div>

      {/* Veladuras para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/70 via-abyss/30 to-abyss/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-abyss/50 via-transparent to-transparent" />

      {/* Cortina de entrada */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.2, ease: EASE }}
        className="absolute inset-0 z-20 origin-top bg-abyss"
      />

      {/* Contenido */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 md:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="mb-6 flex items-center gap-4 text-xs font-medium tracking-[0.45em] text-sky uppercase md:text-sm"
        >
          <span className="h-px w-12 bg-sky md:w-20" />
          {dict.hero.kicker}
        </motion.p>

        <h1 className="font-display max-w-5xl text-[13vw] leading-[0.95] font-medium text-white sm:text-7xl md:text-8xl lg:text-[7.5rem]">
          <StaggeredTitle text={dict.hero.title1} delay={1.05} />
          <br />
          <StaggeredTitle
            text={dict.hero.title2}
            delay={1.35}
            className="italic text-sky"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.9, ease: EASE }}
          className="mt-8 max-w-xl text-base font-light leading-relaxed text-white/85 md:text-lg"
        >
          {dict.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.1, ease: EASE }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href="#contacto"
            className="group relative overflow-hidden rounded-full bg-sky px-9 py-4 text-center text-sm font-semibold tracking-[0.2em] text-ink uppercase transition-transform duration-300 hover:scale-[1.03]"
          >
            <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative">{dict.hero.ctaPrimary}</span>
          </a>
          <a
            href="#obras"
            className="rounded-full border border-white/40 px-9 py-4 text-center text-sm font-medium tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/10"
          >
            {dict.hero.ctaSecondary}
          </a>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.a
        href="#legado"
        aria-label={dict.hero.scrollAria}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div style={{ opacity: indicatorOpacity }}>
          <div className="flex h-12 w-7 items-start justify-center rounded-full border border-white/50 p-1.5">
            <motion.div
              animate={{ y: [0, 16, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2.5 w-1 rounded-full bg-sky"
            />
          </div>
        </motion.div>
      </motion.a>
    </section>
  );
}
