import { useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useDict } from '../../i18n/context';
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
  address: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
};

export default function Contact() {
  const dict = useDict();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const contactItems = [
    { icon: 'phone', label: dict.contact.info.phoneLabel, value: '+34 966 000 191', href: 'tel:+34966000191' },
    { icon: 'email', label: dict.contact.info.emailLabel, value: 'hola@flipperpool.com', href: 'mailto:hola@flipperpool.com' },
    { icon: 'address', label: dict.contact.info.addressLabel, value: dict.contact.info.address, href: '#contacto' },
  ];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSending(true);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: data.get('nombre'),
          telefono: data.get('telefono'),
          email: data.get('email'),
          mensaje: data.get('mensaje'),
          idioma: dict.lang,
        }),
      });

      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error || dict.contact.form.genericError);
      }

      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.contact.form.genericError);
    } finally {
      setSending(false);
    }
  };

  const fieldClasses =
    'w-full border-b border-white/25 bg-transparent py-3 text-white placeholder-white/40 outline-none transition-colors duration-300 focus:border-sky';

  return (
    <section id="contacto" className="relative overflow-hidden bg-ink py-24 md:py-32">
      {/* Ondas decorativas de fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <svg viewBox="0 0 1440 800" className="h-full w-full" preserveAspectRatio="none">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M-100,${140 + i * 120} C300,${80 + i * 120} 700,${220 + i * 120} 1540,${120 + i * 120}`}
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
                <a href={item.href} className="group flex items-center gap-5">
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
                {error && (
                  <p className="text-sm text-red-300" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="group relative w-full overflow-hidden rounded-full bg-sky py-4 text-sm font-semibold tracking-[0.25em] text-ink uppercase transition-transform duration-300 hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70"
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
