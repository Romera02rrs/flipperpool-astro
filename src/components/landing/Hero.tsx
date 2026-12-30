import { motion, useScroll, useTransform } from 'framer-motion';
// La portada es el primer fotograma del vídeo: si cambias uno, regenera el otro o parpadeará
import heroPoster from '../../assets/hero-poster.webp';
import heroMp4 from '../../assets/hero-video.mp4';
import heroWebm from '../../assets/hero-video.webm';
import { useDict } from '../../i18n/context';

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
    <section id="inicio" data-dark="0" className="relative h-svh min-h-[620px] overflow-hidden">
      {/* Vídeo de fondo con parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 will-change-transform">
        <video
          className="h-[115%] w-full object-cover"
          poster={heroPoster.src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          <source src={heroWebm} type="video/webm" />
          <source src={heroMp4} type="video/mp4" />
        </video>
      </motion.div>

      {/* Veladuras para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/70 via-abyss/55 to-abyss/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-abyss/50 via-transparent to-transparent" />

      {/* Contenido */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 md:px-10"
      >
        {/* Visible desde el HTML del servidor: las entradas solo mueven, nunca ocultan */}
        <h1 className="text-white">
          <span className="animate-rise mb-6 flex items-center gap-4 text-xs font-medium tracking-[0.45em] text-sky uppercase [text-shadow:0_1px_10px_rgb(4_29_56/0.7)] md:text-sm [@media(max-height:700px)]:mb-4">
            <span className="h-px w-12 bg-sky md:w-20" />
            {dict.hero.kicker}
          </span>{' '}
          <span className="animate-rise font-display block max-w-5xl text-[13vw] leading-[0.95] font-medium sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            {dict.hero.title1} <br />
            <em className="text-sky">{dict.hero.title2}</em>
          </span>
        </h1>

        <p className="animate-rise mt-8 max-w-xl text-base leading-relaxed font-light text-white/85 md:text-lg [@media(max-height:700px)]:mt-5">
          {dict.hero.subtitle}
        </p>

        <div
          className="animate-rise mt-10 flex flex-col gap-4 sm:flex-row sm:items-center [@media(max-height:700px)]:mt-6 [@media(max-height:700px)]:gap-3"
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
        </div>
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
