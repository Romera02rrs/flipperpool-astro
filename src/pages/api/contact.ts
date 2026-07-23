export const prerender = false;

import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { nombre, email, telefono, mensaje, idioma } = body as {
      nombre?: string;
      email?: string;
      telefono?: string;
      mensaje?: string;
      idioma?: string;
    };

    if (!nombre?.trim() || !email?.trim() || !mensaje?.trim()) {
      return new Response(
        JSON.stringify({ success: false, error: 'Faltan campos requeridos' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const gmailUser = import.meta.env.GMAIL_USER;
    const gmailPass = import.meta.env.GMAIL_APP_PASSWORD;
    const recipient = import.meta.env.RECIPIENT_EMAIL;

    if (!gmailUser || !gmailPass || !recipient) {
      console.error('Missing email environment variables');
      return new Response(
        JSON.stringify({ success: false, error: 'Servicio de correo no configurado' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const idiomaNombre =
      { es: 'Español', en: 'Inglés', de: 'Alemán', fr: 'Francés' }[idioma ?? ''] ??
      'No especificado';

    const safeNombre = escapeHtml(nombre.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeTelefono = escapeHtml((telefono || 'No especificado').trim());
    const safeMensaje = escapeHtml(mensaje.trim());

    const info = await transporter.sendMail({
      from: gmailUser,
      to: recipient,
      replyTo: email.trim(),
      subject: `Nuevo contacto desde Flipperpool — ${nombre.trim()}`,
      text: `
Nuevo contacto recibido desde Flipperpool

Nombre: ${nombre.trim()}
Email: ${email.trim()}
Teléfono: ${(telefono || 'No especificado').trim()}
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
