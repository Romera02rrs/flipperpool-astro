import { DurableObject } from 'cloudflare:workers';
import { extractContact } from './contact-data';
import { sendDigest, sendLead, type Conversation, type Message } from './emails';
import { LIMITS } from './limits';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
/** Sin mensajes durante este tiempo, la conversación se da por terminada */
const IDLE = 30 * MINUTE;
const RETRY = 60 * MINUTE;
const RETENTION = 90 * DAY;
/** Hora UTC del resumen diario: las 8:00 en España en invierno, las 9:00 en verano */
const DIGEST_HOUR = 7;

const dayOf = (time: number) => new Date(time).toISOString().slice(0, 10);

function nextDigest(now: number) {
  const next = new Date(now).setUTCHours(DIGEST_HOUR, 0, 0, 0);
  return next > now ? next : next + DAY;
}

export type LimitReason = 'conversation' | 'daily';
type Turn =
  | { ok: false; reason: LimitReason }
  | { ok: true; conversation: Conversation; messages: Message[]; remaining: number };

/**
 * Una sola instancia para toda la web: guarda las conversaciones, aplica los límites
 * (que son globales) y manda el resumen diario. LIMITS.messagesPerDay acota su carga.
 */
export class ChatStore extends DurableObject {
  private sql = this.ctx.storage.sql;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS conversations (
        id TEXT PRIMARY KEY,
        lang TEXT NOT NULL,
        page TEXT NOT NULL,
        started_at INTEGER NOT NULL,
        last_at INTEGER NOT NULL,
        reported_at INTEGER NOT NULL DEFAULT 0,
        email TEXT,
        phone TEXT,
        name TEXT,
        size TEXT,
        address TEXT,
        notes TEXT,
        leads_sent INTEGER NOT NULL DEFAULT 0,
        lead_pending INTEGER NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        conversation_id TEXT NOT NULL,
        role TEXT NOT NULL,
        content TEXT NOT NULL,
        at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS messages_by_conversation ON messages (conversation_id, id);
      CREATE TABLE IF NOT EXISTS usage (
        day TEXT NOT NULL,
        key TEXT NOT NULL,
        n INTEGER NOT NULL,
        PRIMARY KEY (day, key)
      );
      CREATE TABLE IF NOT EXISTS digests (day TEXT PRIMARY KEY);
    `);
  }

  /** Comprueba los límites, guarda el mensaje del visitante y devuelve la conversación. */
  async addUserMessage(input: {
    id?: string;
    text: string;
    lang: string;
    page: string;
    ip: string;
  }): Promise<Turn> {
    const now = Date.now();
    const day = dayOf(now);
    const existing = input.id ? this.conversation(input.id) : undefined;

    const sent = existing ? this.messages(existing.id).filter((m) => m.role === 'user').length : 0;
    if (sent >= LIMITS.messagesPerConversation) return { ok: false, reason: 'conversation' };
    if (
      this.used(day, 'total') >= LIMITS.messagesPerDay ||
      this.used(day, `msg:${input.ip}`) >= LIMITS.messagesPerIpDay ||
      (!existing && this.used(day, `conv:${input.ip}`) >= LIMITS.conversationsPerIpDay)
    ) {
      return { ok: false, reason: 'daily' };
    }

    this.count(day, 'total');
    this.count(day, `msg:${input.ip}`);

    const id = existing?.id ?? crypto.randomUUID();
    if (!existing) {
      this.count(day, `conv:${input.ip}`);
      this.sql.exec(
        'INSERT INTO conversations (id, lang, page, started_at, last_at) VALUES (?, ?, ?, ?, ?)',
        id, input.lang, input.page, now, now,
      );
    }
    this.addMessage(id, 'user', input.text, now);

    const { email, phone } = extractContact(input.text);
    if ((email && email !== existing?.email) || (phone && phone !== existing?.phone)) {
      this.sql.exec(
        `UPDATE conversations
         SET email = COALESCE(?, email), phone = COALESCE(?, phone), lead_pending = 1
         WHERE id = ?`,
        email ?? null, phone ?? null, id,
      );
      await this.wakeBy(now + IDLE);
    }
    await this.wakeBy(nextDigest(now));

    return {
      ok: true,
      conversation: this.conversation(id)!,
      messages: this.messages(id),
      remaining: LIMITS.messagesPerConversation - sent - 1,
    };
  }

  addReply(id: string, text: string) {
    this.addMessage(id, 'assistant', text, Date.now());
  }

  /** Guarda lo que el asistente ha recogido y envía la solicitud a la empresa. */
  async submitLead(
    id: string,
    data: { name: string; size: string; address: string; notes: string },
  ): Promise<'sent' | 'missing_contact' | 'too_many' | 'failed'> {
    const current = this.conversation(id);
    if (!current || !(current.email || current.phone)) return 'missing_contact';
    if (current.leads_sent >= LIMITS.leadsPerConversation) return 'too_many';

    // Un campo vacío no borra lo que ya se sabía
    this.sql.exec(
      `UPDATE conversations
       SET name = COALESCE(NULLIF(?, ''), name), size = COALESCE(NULLIF(?, ''), size),
           address = COALESCE(NULLIF(?, ''), address), notes = COALESCE(NULLIF(?, ''), notes),
           lead_pending = 1
       WHERE id = ?`,
      data.name, data.size, data.address, data.notes, id,
    );
    if (await this.deliverLead(id, false)) return 'sent';
    await this.wakeBy(Date.now() + IDLE); // la alarma lo reintenta
    return 'failed';
  }

  async alarm() {
    const now = Date.now();

    // Quien dejó correo o teléfono y se fue sin completar la solicitud no se pierde
    const pending = this.sql
      .exec<{ id: string; last_at: number }>('SELECT id, last_at FROM conversations WHERE lead_pending = 1')
      .toArray();
    for (const { id, last_at } of pending) {
      if (last_at + IDLE > now) await this.wakeBy(last_at + IDLE);
      else if (!(await this.deliverLead(id, true))) await this.wakeBy(now + RETRY);
    }

    const today = dayOf(now);
    const done = this.sql.exec('SELECT day FROM digests WHERE day = ?', today).toArray().length > 0;
    if (!done && new Date(now).getUTCHours() >= DIGEST_HOUR) {
      if (await this.deliverDigest(now)) {
        this.sql.exec('DELETE FROM digests');
        this.sql.exec('INSERT INTO digests (day) VALUES (?)', today);
      } else {
        await this.wakeBy(now + RETRY);
      }
    }

    // Limpieza: lo que no se ha podido enviar todavía no se borra
    this.sql.exec('DELETE FROM usage WHERE day < ?', today);
    this.sql.exec(
      'DELETE FROM conversations WHERE last_at < ? AND reported_at >= last_at AND lead_pending = 0',
      now - RETENTION,
    );
    this.sql.exec('DELETE FROM messages WHERE conversation_id NOT IN (SELECT id FROM conversations)');

    if (this.sql.exec('SELECT id FROM conversations LIMIT 1').toArray().length > 0) {
      await this.wakeBy(nextDigest(now));
    }
  }

  private async deliverLead(id: string, automatic: boolean) {
    const conversation = this.conversation(id)!;
    try {
      await sendLead(conversation, this.messages(id), automatic);
    } catch (error) {
      console.error('No se pudo enviar la solicitud del chat:', error);
      return false;
    }
    // Si mientras se enviaba ha llegado otro contacto, sigue pendiente
    this.sql.exec(
      `UPDATE conversations
       SET leads_sent = leads_sent + 1,
           lead_pending = CASE WHEN email IS ? AND phone IS ? THEN 0 ELSE 1 END
       WHERE id = ?`,
      conversation.email, conversation.phone, id,
    );
    return true;
  }

  /** Conversaciones terminadas que aún no se han enviado (o que han seguido desde entonces). */
  private async deliverDigest(now: number) {
    const conversations = this.sql
      .exec<Conversation>(
        'SELECT * FROM conversations WHERE last_at > reported_at AND last_at <= ? ORDER BY started_at',
        now - IDLE,
      )
      .toArray();
    if (conversations.length === 0) return true;
    try {
      await sendDigest(conversations.map((c) => ({ ...c, messages: this.messages(c.id) })), now);
    } catch (error) {
      console.error('No se pudo enviar el resumen del chat:', error);
      return false;
    }
    for (const { id, last_at } of conversations) {
      this.sql.exec('UPDATE conversations SET reported_at = ? WHERE id = ?', last_at, id);
    }
    return true;
  }

  private conversation(id: string): Conversation | undefined {
    return this.sql.exec<Conversation>('SELECT * FROM conversations WHERE id = ?', id).toArray()[0];
  }

  private messages(id: string): Message[] {
    return this.sql
      .exec<Message>('SELECT role, content, at FROM messages WHERE conversation_id = ? ORDER BY id', id)
      .toArray();
  }

  private addMessage(id: string, role: Message['role'], content: string, at: number) {
    this.sql.exec(
      'INSERT INTO messages (conversation_id, role, content, at) VALUES (?, ?, ?, ?)',
      id, role, content, at,
    );
    this.sql.exec('UPDATE conversations SET last_at = ? WHERE id = ?', at, id);
  }

  private used(day: string, key: string) {
    const row = this.sql.exec<{ n: number }>('SELECT n FROM usage WHERE day = ? AND key = ?', day, key).toArray()[0];
    return row?.n ?? 0;
  }

  private count(day: string, key: string) {
    this.sql.exec(
      'INSERT INTO usage (day, key, n) VALUES (?, ?, 1) ON CONFLICT (day, key) DO UPDATE SET n = n + 1',
      day, key,
    );
  }

  /** Solo hay una alarma por objeto: se adelanta si hace falta, nunca se retrasa. */
  private async wakeBy(time: number) {
    const current = await this.ctx.storage.getAlarm();
    if (current === null || current > time) await this.ctx.storage.setAlarm(time);
  }
}
