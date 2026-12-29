import logo from '../../assets/logo.svg';
import { BUSINESS } from '../../business';
import { useDict } from '../../i18n/context';
import type { LocaleCode } from '../../i18n';
import { LEGAL_DOCS, LEGAL_ROUTES } from '../../i18n/legal-routes';
import { SERVICE_PAGES, SERVICE_ROUTES } from '../../i18n/service-routes';
import { InstagramIcon, WAVE } from './shared';

export default function Footer() {
  const dict = useDict();
  const year = new Date().getFullYear();

  return (
    <footer data-dark="45" className="relative overflow-hidden bg-abyss">
      {/* Ola superior animada */}
      <div className="relative h-14 overflow-hidden md:h-20" aria-hidden="true">
        <svg
          viewBox="0 0 2880 90"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 h-full w-[200%] min-w-[1600px] animate-[marquee_18s_linear_infinite] md:min-w-[2880px] md:animate-[marquee_9s_linear_infinite]"
        >
          <path
            d={`${WAVE} L2880,0 L0,0 Z`}
            fill="var(--color-paper)"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-10 pb-8 md:px-10">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <div className="flex items-center gap-3">
              <img src={logo.src} alt="" width="48" height="43" loading="lazy" className="w-12 brightness-0 invert" />
              <span className="font-display text-3xl font-semibold text-white">Flipper Pool</span>
            </div>
            <p className="max-w-xs text-center text-sm font-light text-white/50 md:text-left">
              {dict.footer.tagline}
            </p>
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2.5 py-1 text-sm text-white/80 transition-colors hover:text-sky"
            >
              <InstagramIcon />
              {BUSINESS.instagramHandle}
            </a>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {dict.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-[0.25em] text-white/60 uppercase transition-colors hover:text-sky"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80 md:justify-start">
          {SERVICE_PAGES.map((page) => {
            const { path, label } = SERVICE_ROUTES[dict.lang as LocaleCode][page];
            return (
              <a key={page} href={path} className="py-1 transition-colors hover:text-sky">
                {label}
              </a>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-light text-white/70 md:justify-start">
          {LEGAL_DOCS.map((doc) => {
            const { path, label } = LEGAL_ROUTES[dict.lang as LocaleCode][doc];
            return (
              <a key={doc} href={path} className="py-1 transition-colors hover:text-sky">
                {label}
              </a>
            );
          })}
          <button type="button" data-cookie-settings className="cursor-pointer py-1 transition-colors hover:text-sky">
            {dict.footer.cookieSettings}
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 md:flex-row">
          <p className="text-xs font-light text-white/40">
            © {year} {dict.footer.copyright}
          </p>
          <p className="text-xs font-light text-white/40">{dict.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
