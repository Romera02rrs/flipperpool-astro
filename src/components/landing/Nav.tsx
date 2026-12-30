import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../../assets/logo.svg';
import { useDict } from '../../i18n/context';
import { LOCALES } from '../../i18n';
import { BUSINESS } from '../../business';
import { EASE } from './shared';

function LangSwitcher({ scrolled, ariaLabel }: { scrolled: boolean; ariaLabel: string }) {
  const dict = useDict();
  return (
    <div
      role="navigation"
      aria-label={ariaLabel}
      className={`flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] ${
        scrolled ? 'text-ink/70' : 'text-white/70'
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

  // Sobre fondo claro (scroll o menú móvil abierto) la cabecera va en oscuro
  const dark = scrolled || open;
  // «Servicios» se queda solo en el pie
  const links = dict.nav.links.filter((link) => link.href !== '#servicios');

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 shadow-[0_1px_30px_rgba(4,97,193,0.12)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav aria-label={dict.nav.menuAria} className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10 md:py-4">
        <a href="#inicio" className="relative z-50 flex items-center gap-3">
          <img
            src={logo.src}
            alt=""
            width="52"
            height="47"
            className={`w-11 transition-all duration-500 md:w-13 ${
              dark ? '' : 'drop-shadow-[0_2px_12px_rgba(4,29,56,0.45)] brightness-0 invert'
            }`}
          />
          <span
            className={`font-display text-2xl font-semibold tracking-wide transition-colors duration-500 ${
              dark ? 'text-ink' : 'text-white'
            }`}
          >
            Flipper Pool
            <span className={`ml-2 hidden text-xs font-sans font-light tracking-[0.3em] uppercase sm:inline ${dark ? 'text-deep' : 'text-sky'}`}>
              {dict.nav.badge}
            </span>
          </span>
        </a>

        {/* Enlaces escritorio */}
        <ul className="hidden items-center gap-8 whitespace-nowrap xl:flex">
          {links.map((link) => (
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

        {/* WhatsApp y menú en móvil */}
        <div className="flex items-center gap-2 xl:hidden">
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noopener"
          aria-label={`WhatsApp: ${BUSINESS.phone}`}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full bg-sky text-ink"
        >
          <svg viewBox="0 0 24 24" className="h-5.5 w-5.5" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
          </svg>
        </a>
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? dict.nav.menuClose : dict.nav.menuOpen}
          aria-expanded={open}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5"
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
        </div>
      </nav>
    </header>

    {/* Menú móvil: fuera del header porque su backdrop-blur crea un
        containing block que rompería el posicionamiento fixed del overlay */}
    <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(140% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-white/95 backdrop-blur-2xl xl:hidden"
          >
            {links.map((link, i) => (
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
              transition={{ delay: 0.15 + links.length * 0.07, duration: 0.5, ease: EASE }}
              className="mt-6 rounded-full bg-deep px-10 py-4 text-sm font-medium tracking-[0.25em] text-white uppercase"
            >
              {dict.nav.ctaMobile}
            </motion.a>

            {/* Selector de idioma móvil */}
            <motion.nav
              aria-label={dict.nav.langAria}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + links.length * 0.07, duration: 0.5, ease: EASE }}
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
