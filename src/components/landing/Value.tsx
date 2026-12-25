import { useDict } from '../../i18n/context';
import { Reveal, SectionTag } from './shared';

/** Datos de Fotocasa por ciudad (agosto de 2026): del 0,4 % de Valladolid al 30 % de Palencia. */
const FOTOCASA_URL = 'https://diariodeavisos.elespanol.com/2026/08/vivienda-encarecer-santa-cruz-piscina/';

export default function Value() {
  const { tag, headingBefore, headingEm, body, figures, note } = useDict().value;
  const [noteBefore, noteAfter] = note.split('Fotocasa'); // el nombre lleva el enlace a la fuente

  return (
    <section id="valor" className="bg-mist py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 text-center md:px-10">
        <SectionTag>{tag}</SectionTag>
        <Reveal delay={0.1}>
          <h2 className="font-display mx-auto mt-6 max-w-3xl text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
            {headingBefore}
            <em className="text-deep">{headingEm}</em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-2xl text-balance text-base leading-relaxed font-light text-ink/70 md:text-lg">
            {body}
          </p>
        </Reveal>

        <dl className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {figures.map(({ label, value }, i) => (
            <Reveal
              key={label}
              delay={0.3 + i * 0.1}
              className="flex flex-col justify-between border-t-2 border-deep/20 pt-5"
            >
              <dt className="text-xs font-medium tracking-[0.18em] text-ink/70 uppercase">{label}</dt>
              <dd
                className={`font-display mt-2 text-4xl font-semibold whitespace-nowrap md:text-5xl ${
                  i === figures.length - 1 ? 'text-deep' : 'text-ink'
                }`}
              >
                {value}
              </dd>
            </Reveal>
          ))}
        </dl>

        <p className="mx-auto mt-12 max-w-2xl text-sm leading-relaxed font-light text-balance text-ink/70">
          {noteBefore}
          <a
            href={FOTOCASA_URL}
            target="_blank"
            rel="noopener"
            className="text-deep underline underline-offset-4"
          >
            Fotocasa
          </a>
          {noteAfter}
        </p>
      </div>
    </section>
  );
}
