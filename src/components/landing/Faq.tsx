import { useDict } from '../../i18n/context';
import { Reveal, SectionTag } from './shared';

export default function Faq() {
  const { tag, headingBefore, headingEm, items } = useDict().faq;

  return (
    <section id="preguntas" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-10">
        <div className="mb-12 text-center md:mb-16">
          <SectionTag>{tag}</SectionTag>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
              {headingBefore}
              <em className="text-deep">{headingEm}</em>
            </h2>
          </Reveal>
        </div>

        {/* <details> nativo: las respuestas están en el HTML aunque no se desplieguen */}
        <div className="border-t border-ink/15">
          {items.map(({ question, answer }, i) => (
            <details key={question} open={i === 0} className="group border-b border-ink/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-2xl font-medium text-ink transition-colors group-hover:text-deep md:text-3xl">
                  {question}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-3xl leading-none font-light text-deep transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-base leading-relaxed font-light text-ink/75 md:text-lg">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
