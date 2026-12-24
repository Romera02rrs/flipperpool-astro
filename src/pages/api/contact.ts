export const prerender = false;

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import tls from 'node:tls';
import nodemailer from 'nodemailer';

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

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getEnv(name: string): string | undefined {
  const fromWorker = (env as Record<string, string | undefined>)[name];
  if (fromWorker) return fromWorker;
  return import.meta.env[name] as string | undefined;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { nombre, email, telefono, provincia, municipio, mensaje, idioma, privacidad } = body as {
      nombre?: string;
      email?: string;
      telefono?: string;
      provincia?: string;
      municipio?: string;
      mensaje?: string;
      idioma?: string;
      privacidad?: boolean;
    };

    const provinciasValidas = ['Alicante', 'Valencia'] as const;
    const provinciaOk =
      typeof provincia === 'string' &&
      provinciasValidas.includes(provincia as (typeof provinciasValidas)[number]);

    if (
      !nombre?.trim() ||
      !email?.trim() ||
      !mensaje?.trim() ||
      !municipio?.trim() ||
      privacidad !== true ||
      !provinciaOk
    ) {
      return new Response(
        JSON.stringify({ success: false, error: 'Faltan campos requeridos' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const gmailUser = getEnv('GMAIL_USER');
    const gmailAppPassword = getEnv('GMAIL_APP_PASSWORD');
    const recipient = getEnv('RECIPIENT_EMAIL');
    const recipientCc = getEnv('RECIPIENT_CC');

    if (!gmailUser || !gmailAppPassword || !recipient) {
      console.error('Missing email environment variables');
      return new Response(
        JSON.stringify({ success: false, error: 'Servicio de correo no configurado' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const idiomaNombre =
      { es: 'Español', en: 'Inglés', de: 'Alemán', fr: 'Francés' }[idioma ?? ''] ??
      'No especificado';

    const safeNombre = escapeHtml(nombre.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeTelefono = escapeHtml((telefono || 'No especificado').trim());
    const safeProvincia = escapeHtml(provincia.trim());
    const safeMunicipio = escapeHtml(municipio.trim());
    const safeMensaje = escapeHtml(mensaje.trim());

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
      getSocket: (_options, callback) => openSmtpSocket(callback),
    });

    const info = await transporter.sendMail({
      from: gmailUser,
      to: recipient,
      ...(recipientCc ? { cc: recipientCc } : {}),
      replyTo: email.trim(),
      subject: `Nuevo contacto desde Flipperpool — ${nombre.trim()} (${municipio.trim()}, ${provincia.trim()})`,
      text: `
Nuevo contacto recibido desde Flipperpool

Nombre: ${nombre.trim()}
Email: ${email.trim()}
Teléfono: ${(telefono || 'No especificado').trim()}
Provincia: ${provincia.trim()}
Municipio: ${municipio.trim()}
Idioma del cliente: ${idiomaNombre}
Mensaje:
${mensaje.trim()}
      `.trim(),
      html: `
        <h2>Nuevo contacto recibido desde Flipperpool</h2>
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <p><strong>Nombre:</strong> ${safeNombre}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Teléfono:</strong> ${safeTelefono}</p>
          <p><strong>Provincia:</strong> ${safeProvincia}</p>
          <p><strong>Municipio:</strong> ${safeMunicipio}</p>
          <p><strong>Idioma del cliente:</strong> ${escapeHtml(idiomaNombre)}</p>
          <p><strong>Mensaje:</strong></p>
          <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${safeMensaje}</p>
        </div>
      `,
    });

    return new Response(
      JSON.stringify({ success: true, messageId: info.messageId }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (error) {
    console.error('Error sending contact email:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Error al enviar el correo',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
