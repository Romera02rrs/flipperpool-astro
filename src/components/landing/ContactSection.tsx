import type { Dictionary } from '../../i18n';
import { I18nProvider } from '../../i18n/context';
import Contact from './Contact';

/** El formulario de la portada, suelto para otras páginas. Solo recibe los textos que usa, para no cargar el resto. */
export default function ContactSection({ dict }: { dict: Pick<Dictionary, 'lang' | 'contact'> }) {
  return (
    <I18nProvider dict={dict as Dictionary}>
      <Contact />
    </I18nProvider>
  );
}
