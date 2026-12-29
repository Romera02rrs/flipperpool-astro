export const prerender = false;

import type { APIRoute } from 'astro';
import { MAX_PHOTO_BYTES, MAX_PHOTOS, SOURCES, type Source } from '../../contact-form';
import { es } from '../../i18n';
import { escapeHtml, getEnv, sendMail } from '../../lib/mail';

const fail = (status: number, error: string) =>
  new Response(JSON.stringify({ success: false, error }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request }) => {
  try {
    if (Number(request.headers.get('content-length')) > MAX_PHOTOS * MAX_PHOTO_BYTES + 50_000) {
      return fail(413, 'Las fotos pesan demasiado');
    }

    const form = await request.formData();
    const body = JSON.parse(String(form.get('datos')));
    const { nombre, email, telefono, provincia, municipio, mensaje, origen, idioma, privacidad } = body as {
      nombre?: string;
      email?: string;
      telefono?: string;
      provincia?: string;
      municipio?: string;
      mensaje?: string;
      origen?: string;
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

    // Fotos del terreno, opcionales. La web ya las reduce y las pasa a JPEG; aquí se comprueba.
    const photos = form.getAll('fotos');
    if (photos.length > MAX_PHOTOS) return fail(400, `Puedes enviar ${MAX_PHOTOS} fotos como máximo`);
    const attachments = [];
    for (const [i, photo] of photos.entries()) {
      if (!(photo instanceof File)) return fail(400, 'Foto no válida');
      if (photo.size > MAX_PHOTO_BYTES) return fail(413, 'Las fotos pesan demasiado');
      const jpeg = Buffer.from(await photo.arrayBuffer());
      if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8 || jpeg[2] !== 0xff) return fail(415, 'La foto no es JPEG');
      attachments.push({ filename: `terreno-${i + 1}.jpg`, content: jpeg, contentType: 'image/jpeg' });
    }
    const origenNombre = SOURCES.includes(origen as Source)
      ? es.contact.form.sources[origen as Source]
      : 'No indicado';
    const fotosTexto = attachments.length ? `${attachments.length} (adjuntas)` : 'Sin fotos';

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

    const info = await sendMail({
      to: recipient,
      ...(recipientCc ? { cc: recipientCc } : {}),
      replyTo: email.trim(),
      subject: `Nuevo contacto desde Flipper Pool — ${nombre.trim()} (${municipio.trim()}, ${provincia.trim()})`,
      text: `
Nuevo contacto recibido desde Flipper Pool

Nombre: ${nombre.trim()}
Email: ${email.trim()}
Teléfono: ${(telefono || 'No especificado').trim()}
Provincia: ${provincia.trim()}
Municipio: ${municipio.trim()}
Idioma del cliente: ${idiomaNombre}
Cómo nos ha conocido: ${origenNombre}
Fotos del terreno: ${fotosTexto}
Mensaje:
${mensaje.trim()}
      `.trim(),
      html: `
        <h2>Nuevo contacto recibido desde Flipper Pool</h2>
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <p><strong>Nombre:</strong> ${safeNombre}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Teléfono:</strong> ${safeTelefono}</p>
          <p><strong>Provincia:</strong> ${safeProvincia}</p>
          <p><strong>Municipio:</strong> ${safeMunicipio}</p>
          <p><strong>Idioma del cliente:</strong> ${escapeHtml(idiomaNombre)}</p>
          <p><strong>Cómo nos ha conocido:</strong> ${escapeHtml(origenNombre)}</p>
          <p><strong>Fotos del terreno:</strong> ${fotosTexto}</p>
          <p><strong>Mensaje:</strong></p>
          <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${safeMensaje}</p>
        </div>
      `,
      attachments,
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
