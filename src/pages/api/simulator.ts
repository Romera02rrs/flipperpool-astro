export const prerender = false;

import type { APIRoute } from 'astro';
import { parseDesign, summarize } from '../../components/simulator/design';
import { SIMULATOR } from '../../i18n/simulator';
import { escapeHtml, getEnv, sendMail } from '../../lib/mail';

const MAX_IMAGE = 2 * 1024 * 1024;
const LANGUAGES: Record<string, string> = { es: 'Español', en: 'Inglés', de: 'Alemán', fr: 'Francés' };

const respond = (status: number, error?: string) =>
  new Response(JSON.stringify(error ? { success: false, error } : { success: true }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

/** Petición de presupuesto desde el simulador: datos de contacto, diseño e imagen del jardín. No se guarda nada. */
export const POST: APIRoute = async ({ request }) => {
  if (Number(request.headers.get('content-length')) > MAX_IMAGE + 20_000) return respond(413, 'Imagen demasiado grande');

  let data: Record<string, unknown>;
  let image: FormDataEntryValue | null;
  try {
    const form = await request.formData();
    data = JSON.parse(String(form.get('datos')));
    image = form.get('imagen');
    if (typeof data !== 'object' || data === null) throw new Error();
  } catch {
    return respond(400, 'Petición no válida');
  }

  if (data.web) return respond(200); // trampa para robots: que crean que ha funcionado

  const text = (key: string) => (typeof data[key] === 'string' ? data[key].replace(/\s+/g, ' ').trim().slice(0, 120) : '');
  const [nombre, telefono, municipio, provincia, email, medidas] = ['nombre', 'telefono', 'municipio', 'provincia', 'email', 'medidas'].map(text);
  // En el mensaje se respetan los saltos de línea
  const mensaje = typeof data.mensaje === 'string' ? data.mensaje.trim().slice(0, 1000) : '';
  const design = parseDesign(data.piscina);
  if (!nombre || !municipio || telefono.replace(/\D/g, '').length < 6 || !['Alicante', 'Valencia'].includes(provincia) || data.privacidad !== true) {
    return respond(400, 'Faltan campos requeridos');
  }
  if (!design) return respond(400, 'Diseño no válido');
  if (!(image instanceof File)) return respond(400, 'Falta la imagen');
  if (image.size > MAX_IMAGE) return respond(413, 'Imagen demasiado grande');
  const jpeg = Buffer.from(await image.arrayBuffer());
  if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8 || jpeg[2] !== 0xff) return respond(415, 'La imagen no es JPEG');

  const validEmail = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ? email : '';
  const contact = [
    { label: 'Nombre', value: nombre },
    { label: 'Teléfono', value: telefono },
    { label: 'Municipio', value: `${municipio} (${provincia})` },
    { label: 'Correo', value: email || 'No facilitado' },
    { label: 'Idioma del cliente', value: LANGUAGES[text('idioma')] ?? 'No especificado' },
    { label: 'Mensaje', value: mensaje || 'Sin mensaje' },
  ];
  const pool = [
    { label: 'Tamaño en metros', value: medidas || 'No indicado' },
    ...summarize(design, SIMULATOR.es).map((row) => (row.label === '+' ? { ...row, label: 'Extras' } : row)),
  ];
  const plain = (rows: typeof pool) => rows.map((r) => `${r.label}: ${r.value}`).join('\n');
  const html = (rows: typeof pool) =>
    rows.map((r) => `<p style="margin:4px 0;white-space:pre-line"><strong>${escapeHtml(r.label)}:</strong> ${escapeHtml(r.value)}</p>`).join('');

  try {
    await sendMail({
      to: getEnv('RECIPIENT_EMAIL'),
      cc: getEnv('RECIPIENT_CC'),
      ...(validEmail ? { replyTo: validEmail } : {}),
      subject: `Presupuesto desde el simulador — ${nombre} (${municipio}, ${provincia})`,
      text: `Petición de presupuesto desde el simulador de piscinas\n\n${plain(contact)}\n\nPISCINA ELEGIDA\n${plain(pool)}\n\nLa imagen va adjunta. Es orientativa: el tamaño en la foto no es exacto.`,
      html: `<div style="font-family:Arial,sans-serif;line-height:1.5;color:#333">
        <h2>Petición de presupuesto desde el simulador</h2>${html(contact)}
        <h3>Piscina elegida</h3>${html(pool)}
        <p><img src="cid:jardin" alt="Jardín con la piscina" style="max-width:100%;height:auto"></p>
        <p style="color:#666">Imagen orientativa: el tamaño en la foto no es exacto.</p></div>`,
      attachments: [{ filename: 'jardin-con-piscina.jpg', content: jpeg, contentType: 'image/jpeg', cid: 'jardin' }],
    });
    return respond(200);
  } catch (error) {
    console.error('Error al enviar la petición del simulador:', error);
    return respond(500, 'No se ha podido enviar');
  }
};
