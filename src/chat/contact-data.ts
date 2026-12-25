import { BUSINESS } from '../business';

const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;

const SEP = '[\\s.-]?';
const SPANISH = `(?:[6789]\\d{2}${SEP}\\d{3}${SEP}\\d{3}|[6789]\\d{2}(?:${SEP}\\d{2}){3}|[89]\\d${SEP}\\d{3}(?:${SEP}\\d{2}){2})`;
// De más a menos concreto: español con prefijo, internacional, español sin prefijo y extranjero con 0 delante
const PHONES = [
  new RegExp(`(?:\\+|\\b00)34${SEP}${SPANISH}(?!\\d)`, 'g'),
  /(?:\+|\b00)[1-9](?:[\s().-]{0,2}\d){7,13}(?!\d)/g,
  new RegExp(`(?<!\\d)${SPANISH}(?!\\d)`, 'g'),
  /(?<!\d)0[1-9](?:[\s./-]?\d){7,10}(?!\d)/g,
];

const digits = (value: string) => value.replace(/\D/g, '');
const OWN_PHONE = digits(BUSINESS.phone).slice(-9);

/**
 * Busca correo y teléfono en un mensaje y los cambia por una marca, para que el
 * dato no salga hacia el proveedor de IA. Los de la propia empresa no cuentan.
 */
export function extractContact(text: string) {
  let email: string | undefined;
  let phone: string | undefined;

  let redacted = text.replace(EMAIL, (match) => {
    if (match.toLowerCase() === BUSINESS.email) return match;
    email = match;
    return '[correo facilitado]';
  });
  for (const pattern of PHONES) {
    redacted = redacted.replace(pattern, (match) => {
      if (digits(match).endsWith(OWN_PHONE)) return match;
      phone = match.trim();
      return '[teléfono facilitado]';
    });
  }
  return { email, phone, redacted };
}
