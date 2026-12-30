import { useRef, useState, type FormEvent } from 'react';
import type { LocaleCode } from '../../i18n';
import { LEGAL_ROUTES } from '../../i18n/legal-routes';
import type { SimulatorTexts } from '../../i18n/simulator';
import { BUSINESS } from '../../business';
import { trackLead } from '../../track';
import { buttonClass, Choices } from './controls';
import type { Design } from './design';

type Province = 'Alicante' | 'Valencia';

export default function QuoteForm({
  t,
  lang,
  design,
  image,
}: {
  t: SimulatorTexts;
  lang: LocaleCode;
  design: Design;
  image: () => Promise<Blob>;
}) {
  const form = useRef<HTMLFormElement>(null);
  const [province, setProvince] = useState<Province | null>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const data = new FormData(form.current!);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const required = { nombre: t.form.name, telefono: t.form.phone, municipio: t.form.town };
    for (const [name, label] of Object.entries(required)) {
      if (value(name)) continue;
      setError(t.form.missing.replace('{field}', label.toLowerCase()));
      form.current!.querySelector<HTMLInputElement>(`[name=${name}]`)?.focus();
      return;
    }
    if (!province) return setError(t.form.missing.replace('{field}', t.form.province.toLowerCase()));
    if (!data.get('privacidad')) return setError(t.form.missingPrivacy);

    setError('');
    setState('sending');
    try {
      const body = new FormData();
      body.set(
        'datos',
        JSON.stringify({
          nombre: value('nombre'),
          telefono: value('telefono'),
          municipio: value('municipio'),
          email: value('email'),
          medidas: value('medidas'),
          mensaje: value('mensaje'),
          web: value('web'),
          provincia: province,
          privacidad: true,
          idioma: lang,
          piscina: design,
        }),
      );
      body.set('imagen', await image(), 'jardin.jpg');
      const response = await fetch('/api/simulator', { method: 'POST', body });
      if (!response.ok) throw new Error(String(response.status));
      setState('sent');
      trackLead('simulador');
    } catch {
      setError(t.form.error);
      setState('idle');
    }
  };

  if (state === 'sent') {
    return (
      <div role="status" className="mt-8 rounded-2xl border-2 border-deep bg-mist p-6">
        <h3 className="font-display text-3xl font-semibold text-deep">{t.form.sentTitle}</h3>
        <p className="mt-3 text-xl">{t.form.sentBody}</p>
      </div>
    );
  }

  const box = 'mt-1.5 block w-full rounded-2xl border-2 border-ink/40 bg-white px-4 text-xl font-normal outline-none focus:border-deep';
  const field = (name: string, label: string, props: React.ComponentProps<'input'>) => (
    <label className="block text-lg font-medium">
      {label}
      <input
        name={name}
        maxLength={120}
        {...props}
        className={`${box} h-14`}
      />
    </label>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="mt-8 space-y-5 border-t-2 border-ink/10 pt-7">
      <div>
        <h3 className="font-display text-3xl font-semibold">{t.form.title}</h3>
        <p className="mt-2 text-lg">{t.form.intro}</p>
      </div>
      {field('nombre', t.form.name, { autoComplete: 'name', required: true })}
      {field('telefono', t.form.phone, { type: 'tel', autoComplete: 'tel', required: true })}
      {field('municipio', t.form.town, { autoComplete: 'address-level2', required: true })}
      <Choices
        legend={t.form.province}
        value={province}
        onChange={setProvince}
        options={[
          { value: 'Alicante', label: 'Alicante' },
          { value: 'Valencia', label: 'Valencia' },
        ]}
      />
      {field('email', t.form.email, { type: 'email', autoComplete: 'email' })}
      {field('medidas', t.form.size, { placeholder: t.form.sizeExample, autoComplete: 'off', maxLength: 60 })}
      <label className="block text-lg font-medium">
        {t.form.message}
        <textarea name="mensaje" rows={4} maxLength={1000} placeholder={t.form.messageExample} className={`${box} py-3`} />
      </label>
      {/* Trampa para robots: una persona no la ve ni llega a ella */}
      <input name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <label className="flex cursor-pointer items-start gap-3 text-lg">
        <input type="checkbox" name="privacidad" className="mt-0.5 h-7 w-7 shrink-0 accent-deep" />
        <span>
          {t.form.privacyBefore}{' '}
          <a href={LEGAL_ROUTES[lang].privacy.path} target="_blank" rel="noopener" className="text-deep underline underline-offset-4">
            {t.form.privacyLink}
          </a>
          .
        </span>
      </label>
      <p className="text-lg text-ink/75">{t.form.attached}</p>
      <div role="alert">
        {error && (
          <p className="rounded-xl bg-red-50 p-4 text-lg font-medium text-red-800">
            {error}
            {error === t.form.error && (
              <a href={BUSINESS.phoneHref} className="mt-1 block font-semibold underline">
                {BUSINESS.phone}
              </a>
            )}
          </p>
        )}
      </div>
      <button type="submit" disabled={state === 'sending'} className={`${buttonClass('primary')} w-full`}>
        {state === 'sending' ? t.form.sending : t.form.send}
      </button>
    </form>
  );
}
