import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../../assets/logo.svg';
import { useDict } from '../../i18n/context';
import { LOCALES } from '../../i18n';
import { EASE } from './shared';

function LangSwitcher({ scrolled, ariaLabel }: { scrolled: boolean; ariaLabel: string }) {
  const dict = useDict();
  return (
    <div
      role="navigation"
      aria-label={ariaLabel}
      className={`flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] ${
        scrolled ? 'text-ink/50' : 'text-white/60'
      }`}
    >
      {LOCALES.map((locale, i) => (
        <span key={locale.code} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="opacity-40">·</span>}
          <a
            href={locale.path}
            hrefLang={locale.hreflang}
            lang={locale.code}
            aria-current={locale.code === dict.lang ? 'page' : undefined}
            title={locale.name}
            className={`uppercase transition-colors duration-300 ${
              locale.code === dict.lang
                ? scrolled
                  ? 'font-bold text-deep'
                  : 'font-bold text-sky'
                : scrolled
                  ? 'hover:text-deep'
                  : 'hover:text-white'
            }`}
          >
            {locale.code}
          </a>
        </span>
      ))}
    </div>
  );
}

export default function Nav() {
  const dict = useDict();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bloquea el scroll de fondo mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.4, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 shadow-[0_1px_30px_rgba(4,97,193,0.12)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10 md:py-4">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src={logo.src}
            alt="Flipperpool"
            width="52"
            height="47"
            className={`w-11 transition-all duration-500 md:w-13 ${
              scrolled ? '' : 'drop-shadow-[0_2px_12px_rgba(4,29,56,0.45)] brightness-0 invert'
            }`}
          />
          <span
            className={`font-display text-2xl font-semibold tracking-wide transition-colors duration-500 ${
              scrolled ? 'text-ink' : 'text-white'
            }`}
          >
            Flipperpool
            <span className={`ml-2 hidden text-xs font-sans font-light tracking-[0.3em] uppercase sm:inline ${scrolled ? 'text-deep' : 'text-sky'}`}>
              {dict.nav.badge}
            </span>
          </span>
        </a>

        {/* Enlaces escritorio */}
        <ul className="hidden items-center gap-8 lg:flex">
          {dict.nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group relative text-[13px] font-medium tracking-[0.2em] uppercase transition-colors duration-500 ${
                  scrolled ? 'text-ink hover:text-deep' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                    scrolled ? 'bg-deep' : 'bg-sky'
                  }`}
                />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              className={`rounded-full border px-6 py-2.5 text-[13px] font-medium tracking-[0.2em] uppercase transition-all duration-500 ${
                scrolled
                  ? 'border-deep bg-deep text-white hover:bg-ink hover:border-ink'
                  : 'border-white/60 text-white hover:bg-white hover:text-ink'
              }`}
            >
              {dict.nav.cta}
            </a>
          </li>
          <li className={`border-l pl-6 ${scrolled ? 'border-ink/15' : 'border-white/25'}`}>
            <LangSwitcher scrolled={scrolled} ariaLabel={dict.nav.langAria} />
          </li>
        </ul>

        {/* Botón móvil */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? dict.nav.menuClose : dict.nav.menuOpen}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 rounded transition-all duration-300 ${
              open ? 'translate-y-2 rotate-45 bg-ink' : scrolled ? 'bg-ink' : 'bg-white'
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded transition-all duration-300 ${
              open ? 'opacity-0' : scrolled ? 'bg-ink' : 'bg-white'
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded transition-all duration-300 ${
              open ? '-translate-y-2 -rotate-45 bg-ink' : scrolled ? 'bg-ink' : 'bg-white'
            }`}
          />
        </button>
      </nav>
    </motion.header>

    {/* Menú móvil: fuera del header porque su backdrop-blur crea un
        containing block que rompería el posicionamiento fixed del overlay */}
    <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(140% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-white/95 backdrop-blur-2xl lg:hidden"
          >
            {dict.nav.links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: EASE }}
                className="font-display py-3 text-4xl font-medium text-ink transition-colors hover:text-deep"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contacto"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + dict.nav.links.length * 0.07, duration: 0.5, ease: EASE }}
              className="mt-6 rounded-full bg-deep px-10 py-4 text-sm font-medium tracking-[0.25em] text-white uppercase"
            >
              {dict.nav.ctaMobile}
            </motion.a>

            {/* Selector de idioma móvil */}
            <motion.nav
              aria-label={dict.nav.langAria}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + dict.nav.links.length * 0.07, duration: 0.5, ease: EASE }}
              className="mt-8 flex gap-3"
            >
              {LOCALES.map((locale) => (
                <a
                  key={locale.code}
                  href={locale.path}
                  hrefLang={locale.hreflang}
                  lang={locale.code}
                  title={locale.name}
                  aria-current={locale.code === dict.lang ? 'page' : undefined}
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                    locale.code === dict.lang
                      ? 'bg-deep text-white'
                      : 'border border-ink/20 text-ink/70 hover:border-deep hover:text-deep'
                  }`}
                >
                  {locale.code}
                </a>
              ))}
            </motion.nav>
          </motion.div>
        )}
    </AnimatePresence>
    </>
  );
}
