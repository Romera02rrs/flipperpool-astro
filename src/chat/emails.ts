import { escapeHtml, getEnv, sendMail } from '../lib/mail';

export type Conversation = {
  id: string;
  lang: string;
  page: string;
  started_at: number;
  last_at: number;
  reported_at: number;
  email: string | null;
  phone: string | null;
  name: string | null;
  size: string | null;
  address: string | null;
  notes: string | null;
  leads_sent: number;
  lead_pending: number;
};
export type Message = { role: 'user' | 'assistant'; content: string; at: number };

const LANGUAGES: Record<string, string> = { es: 'Español', en: 'Inglés', de: 'Alemán', fr: 'Francés' };
const iso = (time: number) => new Date(time).toISOString();

/** Solicitud de presupuesto recogida por el chat, para la empresa. */
export async function sendLead(conversation: Conversation, messages: Message[], automatic: boolean) {
  const { name, email, phone, size, address, notes, lang, leads_sent } = conversation;
  const fields: [string, string][] = [
    ['Nombre', name ?? 'No indicado'],
    ['Email', email ?? 'No indicado'],
    ['Teléfono', phone ?? 'No indicado'],
    ['Medidas deseadas', size ?? 'No indicadas'],
    ['Dirección', address ?? 'No indicada'],
    ['Otros detalles', notes ?? '—'],
    ['Idioma de la web', LANGUAGES[lang] ?? lang],
  ];
  const intro = automatic
    ? 'El visitante dejó un contacto en el chat y se fue sin completar la solicitud. Puede haber más datos en la conversación.'
    : 'El visitante ha dejado sus datos en el chat de la web.';
  const transcript = messages
    .map((m) => `${m.role === 'user' ? 'Visitante' : 'Asistente'}: ${m.content}`)
    .join('\n\n');
  const cc = getEnv('RECIPIENT_CC');
  // Un salto de línea en el asunto o en el destinatario no debe llegar a las cabeceras
  const title = (name ?? phone ?? email ?? '').replace(/\s+/g, ' ');

  await sendMail({
    to: getEnv('RECIPIENT_EMAIL'),
    ...(cc ? { cc } : {}),
    ...(email ? { replyTo: email } : {}),
    subject: `${leads_sent > 0 ? 'Datos actualizados' : 'Nueva solicitud'} desde el chat de Flipper Pool — ${title}`,
    text: `${intro}\n\n${fields.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nConversación\n\n${transcript}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2>Solicitud desde el chat de Flipper Pool</h2>
        <p>${intro}</p>
        ${fields.map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join('')}
        <h3>Conversación</h3>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${escapeHtml(transcript)}</div>
      </div>`,
  });
}

/** Resumen diario con las conversaciones completas en un JSON adjunto. */
export async function sendDigest(conversations: (Conversation & { messages: Message[] })[], now: number) {
  const requests = conversations.filter((c) => c.leads_sent > 0).length;
  const report = {
    generado: iso(now),
    totalConversaciones: conversations.length,
    totalSolicitudes: requests,
    conversaciones: conversations.map((c) => ({
      id: c.id,
      inicio: iso(c.started_at),
      ultimoMensaje: iso(c.last_at),
      idiomaWeb: c.lang,
      pagina: c.page,
      solicitudEnviada: c.leads_sent > 0,
      datos: {
        nombre: c.name,
        email: c.email,
        telefono: c.phone,
        medidas: c.size,
        direccion: c.address,
        detalles: c.notes,
      },
      mensajes: c.messages.map((m) => ({
        rol: m.role === 'user' ? 'visitante' : 'asistente',
        texto: m.content,
        fecha: iso(m.at),
      })),
    })),
  };
  const day = iso(now).slice(0, 10);

  await sendMail({
    to: getEnv('CHAT_LOG_EMAIL'),
    subject: `Chat de Flipper Pool — ${conversations.length} conversaciones, ${requests} solicitudes (${day})`,
    text: 'Conversaciones del chat terminadas desde el último envío. El detalle va en el JSON adjunto.',
    attachments: [
      {
        filename: `chat-flipper-pool-${day}.json`,
        content: JSON.stringify(report, null, 2),
        contentType: 'application/json',
      },
    ],
  });
}
