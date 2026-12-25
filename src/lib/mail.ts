import { env } from 'cloudflare:workers';
import tls from 'node:tls';
import nodemailer, { type SendMailOptions } from 'nodemailer';

const SMTP_HOST = 'smtp.gmail.com';
const SMTP_TIMEOUT_MS = 15_000;

// En workerd, nodemailer >= 10 resuelve el DNS por su cuenta y se queda con una
// IPv6 aunque la red no tenga salida IPv6 (ENETUNREACH). Abrimos el socket por
// nombre de host para que el runtime elija una dirección alcanzable.
function openSmtpSocket(
  callback: (err: Error | null, socket?: { connection: tls.TLSSocket; secured: boolean }) => void,
) {
  const socket = tls.connect({ host: SMTP_HOST, port: 465, servername: SMTP_HOST });
  const onError = (err: Error) => callback(err);
  socket.setTimeout(SMTP_TIMEOUT_MS, () => socket.destroy(new Error('SMTP connection timeout')));
  socket.once('error', onError);
  socket.once('secureConnect', () => {
    socket.setTimeout(0);
    socket.removeListener('error', onError);
    callback(null, { connection: socket, secured: true });
  });
}

export function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function getEnv(name: string): string | undefined {
  const fromWorker = (env as unknown as Record<string, string | undefined>)[name];
  if (fromWorker) return fromWorker;
  return import.meta.env[name] as string | undefined;
}

/** Envía un correo desde la cuenta de Gmail de la web. Lanza un error si no se puede enviar. */
export async function sendMail(message: Omit<SendMailOptions, 'from'>) {
  const user = getEnv('GMAIL_USER');
  const pass = getEnv('GMAIL_APP_PASSWORD');
  if (!user || !pass || !message.to) throw new Error('Servicio de correo no configurado');

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
    getSocket: (_options, callback) => openSmtpSocket(callback),
  });
  return transporter.sendMail({ ...message, from: user });
}
