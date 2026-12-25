export const prerender = false;

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { answer } from '../../chat/assistant';
import { LIMITS } from '../../chat/limits';
import { LOCALES } from '../../i18n';
import { getEnv } from '../../lib/mail';

const MAX_BODY_CHARS = 5_000;

const json = (status: number, data: unknown) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

/** Una conexión IPv6 dispone de un /64 entero: se cuenta la red, no la dirección. */
function visitorKey(request: Request) {
  const ip = request.headers.get('cf-connecting-ip') ?? 'local';
  if (!ip.includes(':')) return ip;
  const [head, tail] = ip.split('::');
  const start = head ? head.split(':') : [];
  const end = tail ? tail.split(':') : [];
  const full = tail === undefined ? start : [...start, ...Array(8 - start.length - end.length).fill('0'), ...end];
  return full.slice(0, 4).join(':');
}

export const POST: APIRoute = async ({ request, url }) => {
  // Solo desde la propia web: evita que otras páginas gasten la cuota
  if (request.headers.get('origin') !== url.origin) return json(403, { error: 'forbidden' });

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) return json(413, { error: 'too_long' });
    body = JSON.parse(raw) ?? {};
  } catch {
    return json(400, { error: 'invalid' });
  }

  const text = typeof body.message === 'string' ? body.message.trim() : '';
  if (!text) return json(400, { error: 'invalid' });
  if (text.length > LIMITS.messageChars) return json(413, { error: 'too_long' });
  if (!getEnv('DEEPSEEK_API_KEY')) {
    console.error('Falta DEEPSEEK_API_KEY');
    return json(503, { error: 'unavailable' });
  }

  try {
    const store = env.CHAT_STORE.getByName('main');
    const turn = await store.addUserMessage({
      id: typeof body.conversationId === 'string' ? body.conversationId : undefined,
      text,
      lang: LOCALES.find((l) => l.code === body.lang)?.code ?? 'es',
      page: typeof body.page === 'string' ? body.page.slice(0, 200) : '',
      ip: visitorKey(request),
    });
    if (!turn.ok) return json(429, { error: turn.reason });

    const { conversation, messages, remaining } = turn;
    try {
      const { reply, leadSent } = await answer(conversation, messages, (data) =>
        store.submitLead(conversation.id, data),
      );
      if (reply) await store.addReply(conversation.id, reply);
      return json(200, { conversationId: conversation.id, reply, leadSent, remaining });
    } catch (error) {
      console.error('Error al generar la respuesta del chat:', error);
      // Se devuelve el id para que el reintento siga en la misma conversación
      return json(502, { error: 'unavailable', conversationId: conversation.id, remaining });
    }
  } catch (error) {
    console.error('Error en el chat:', error);
    return json(500, { error: 'unavailable' });
  }
};
