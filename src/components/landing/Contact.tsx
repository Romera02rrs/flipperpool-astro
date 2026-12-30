import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDict } from '../../i18n/context';
import { LEGAL_ROUTES } from '../../i18n/legal-routes';
import type { LocaleCode } from '../../i18n';
import { BUSINESS } from '../../business';
import { SOURCES } from '../../contact-form';
import { trackLead } from '../../track';
import PhotoField, { type Photo } from './PhotoField';
import { EASE, Reveal, SectionTag } from './shared';

const ICONS: Record<string, ReactNode> = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
};

const PROVINCES = ['Alicante', 'Valencia'] as const;

function Select({
  name,
  label,
  note,
  placeholder,
  options,
  clearable = false,
  fieldClasses,
}: {
  name: string;
  label: string;
  note?: string;
  placeholder: string;
  options: { value: string; label: string }[];
  /** Añade el texto de ayuda como primera opción, para poder dejarlo otra vez sin elegir */
  clearable?: boolean;
  fieldClasses: string;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const selectedLabel = options.find((option) => option.value === value)?.label;
  const items = clearable ? [{ value: '', label: placeholder }, ...options] : options;

  return (
    <div ref={rootRef} className="relative block">
      <span className="mb-1 block text-[11px] font-medium tracking-[0.25em] text-sky/80 uppercase">
        {label}
        {note && <span className="tracking-normal text-white/60 normal-case"> ({note})</span>}
      </span>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className={`${fieldClasses} flex w-full cursor-pointer items-center justify-between gap-3 text-left ${
          selectedLabel ? 'text-white' : 'text-white/60'
        } ${open ? 'border-sky' : ''}`}
      >
        <span className="truncate">{selectedLabel ?? placeholder}</span>
        <motion.svg
          viewBox="0 0 12 8"
          className="h-2.5 w-3 shrink-0 text-sky"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          aria-hidden="true"
        >
          <path d="M1 1.5 6 6.5 11 1.5" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-20 space-y-1.5 overflow-hidden rounded-2xl border border-sky/25 bg-abyss/95 p-1.5 shadow-[0_20px_50px_-12px_rgba(4,29,56,0.85)] backdrop-blur-xl"
          >
            {items.map((option) => {
              const active = value === option.value;
              return (
                <li key={option.value} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      setValue(option.value);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-light transition-colors duration-200 ${
                      active
                        ? 'bg-sky/15 text-sky'
                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{option.label}</span>
                    {active && (
                      <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const dict = useDict();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [preparing, setPreparing] = useState(false);

  const contactItems = [
    { icon: 'phone', label: dict.contact.info.phoneLabel, value: BUSINESS.phone, href: BUSINESS.phoneHref },
    { icon: 'email', label: dict.contact.info.emailLabel, value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
    { icon: 'instagram', label: 'Instagram', value: BUSINESS.instagramHandle, href: BUSINESS.instagram, external: true },
  ];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSending(true);

    const form = event.currentTarget;
    const data = new FormData(form);
    const provincia = String(data.get('provincia') || '');

    if (provincia !== 'Alicante' && provincia !== 'Valencia') {
      setError(dict.contact.form.provincePlaceholder);
      setSending(false);
      return;
    }

    if (data.get('privacidad') !== 'on') {
      setError(dict.contact.form.privacyError);
      setSending(false);
      return;
    }

    try {
      const body = new FormData();
      body.set(
        'datos',
        JSON.stringify({
          nombre: data.get('nombre'),
          telefono: data.get('telefono'),
          email: data.get('email'),
          provincia,
          municipio: data.get('municipio'),
          mensaje: data.get('mensaje'),
          origen: data.get('origen'),
          idioma: dict.lang,
          privacidad: true,
        }),
      );
      photos.forEach((photo, i) => body.append('fotos', photo.blob, `terreno-${i + 1}.jpg`));
      const response = await fetch('/api/contact', { method: 'POST', body });

      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error || dict.contact.form.genericError);
      }

      setSent(true);
      trackLead('contacto');
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.contact.form.genericError);
    } finally {
      setSending(false);
    }
  };

  const fieldClasses =
    'w-full border-b border-white/25 bg-transparent py-3 text-white placeholder-white/60 outline-none transition-colors duration-300 focus:border-sky';

  return (
    <section id="contacto" data-dark="0" className="relative overflow-hidden bg-ink py-24 md:py-32">
      {/* Ondas decorativas de fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <svg viewBox="0 0 1440 800" className="h-full w-full max-lg:w-[2200px]" preserveAspectRatio="none">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M-100,${140 + i * 120} C350,${i * 120} 850,${330 + i * 120} 1540,${100 + i * 120}`}
              fill="none"
              stroke="#8cccff"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        {/* Columna informativa */}
        <div>
          <SectionTag light>{dict.contact.tag}</SectionTag>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] font-medium text-white md:text-6xl">
              {dict.contact.headingBefore}
              <em className="text-sky">{dict.contact.headingEm}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-lg text-base leading-relaxed font-light text-white/70 md:text-lg">
              {dict.contact.subtitle}
            </p>
          </Reveal>

          <div className="mt-12 space-y-6">
            {contactItems.map((item, i) => (
              <Reveal key={item.label} delay={0.25 + i * 0.1}>
                <a
                  href={item.href}
                  {...(item.external && { target: '_blank', rel: 'noopener' })}
                  className="group flex items-center gap-5"
                >
                  <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-sky/30 text-sky transition-all duration-300 group-hover:bg-sky group-hover:text-ink">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {ICONS[item.icon]}
                    </svg>
                  </span>
                  <span>
                    <span className="block text-[11px] font-medium tracking-[0.3em] text-sky/80 uppercase">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-lg font-light text-white transition-colors group-hover:text-sky">
                      {item.value}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Formulario */}
        <Reveal delay={0.2}>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sky/15">
                  <svg viewBox="0 0 24 24" className="h-9 w-9 text-sky" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="font-display mt-6 text-3xl font-medium text-white">
                  {dict.contact.form.successTitle}
                </h3>
                <p className="mt-3 max-w-xs font-light text-white/70">
                  {dict.contact.form.successBody}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <h3 className="font-display text-2xl font-medium text-white md:text-3xl">
                  {dict.contact.form.heading}
                </h3>
                <div className="grid gap-7 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-medium tracking-[0.25em] text-sky/80 uppercase">
                      {dict.contact.form.name}
                    </span>
                    <input
                      type="text"
                      name="nombre"
                      required
                      placeholder={dict.contact.form.namePlaceholder}
                      className={fieldClasses}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-medium tracking-[0.25em] text-sky/80 uppercase">
                      {dict.contact.form.phone}
                    </span>
                    <input
                      type="tel"
                      name="telefono"
                      required
                      placeholder={dict.contact.form.phonePlaceholder}
                      className={fieldClasses}
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1 block text-[11px] font-medium tracking-[0.25em] text-sky/80 uppercase">
                    {dict.contact.form.email}
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder={dict.contact.form.emailPlaceholder}
                    className={fieldClasses}
                  />
                </label>
                <div className="grid gap-7 sm:grid-cols-2">
                  <Select
                    name="provincia"
                    label={dict.contact.form.province}
                    placeholder={dict.contact.form.provincePlaceholder}
                    options={PROVINCES.map((value) => ({ value, label: dict.contact.form[`province${value}`] }))}
                    fieldClasses={fieldClasses}
                  />
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-medium tracking-[0.25em] text-sky/80 uppercase">
                      {dict.contact.form.municipality}
                    </span>
                    <input
                      type="text"
                      name="municipio"
                      required
                      placeholder={dict.contact.form.municipalityPlaceholder}
                      className={fieldClasses}
                      autoComplete="address-level2"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1 block text-[11px] font-medium tracking-[0.25em] text-sky/80 uppercase">
                    {dict.contact.form.message}
                  </span>
                  <textarea
                    name="mensaje"
                    rows={4}
                    required
                    placeholder={dict.contact.form.messagePlaceholder}
                    className={`${fieldClasses} resize-none`}
                  />
                </label>
                <Select
                  name="origen"
                  label={dict.contact.form.source}
                  note={dict.contact.form.optional}
                  placeholder={dict.contact.form.sourcePlaceholder}
                  options={SOURCES.map((value) => ({ value, label: dict.contact.form.sources[value] }))}
                  clearable
                  fieldClasses={fieldClasses}
                />
                <PhotoField photos={photos} onChange={setPhotos} preparing={preparing} onPreparing={setPreparing} />
                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm font-light text-white/80">
                    <input
                      type="checkbox"
                      name="privacidad"
                      required
                      className="mt-0.5 h-5 w-5 shrink-0 accent-sky"
                    />
                    <span>
                      {dict.contact.form.privacyBefore}{' '}
                      <a
                        href={LEGAL_ROUTES[dict.lang as LocaleCode].privacy.path}
                        target="_blank"
                        rel="noopener"
                        className="text-sky underline underline-offset-4"
                      >
                        {dict.contact.form.privacyLink}
                      </a>
                      {dict.contact.form.privacyAfter}.
                    </span>
                  </label>
                  <p className="mt-2 pl-8 text-xs font-light text-white/60">{dict.contact.form.privacyNote}</p>
                </div>
                {error && (
                  <p className="text-sm text-red-300" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending || preparing}
                  className="group relative w-full cursor-pointer overflow-hidden rounded-full bg-sky py-4 text-sm font-semibold tracking-[0.25em] text-ink uppercase transition-transform duration-300 hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70"
                >
                  <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
                  <span className="relative">
                    {sending ? dict.contact.form.sending : dict.contact.form.submit}
                  </span>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
