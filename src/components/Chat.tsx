import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { BUSINESS } from '../business';
import { LIMITS } from '../chat/limits';
import type { Dictionary, LocaleCode } from '../i18n';
import { CHAT_LEGAL_ID, LEGAL_ROUTES } from '../i18n/legal-routes';
import { trackLead } from '../track';

interface ChatMessage {
  role: 'user' | 'assistant' | 'lead';
  text: string;
}
interface ApiResponse {
  conversationId?: string;
  reply?: string;
  leadSent?: boolean;
  remaining?: number;
  error?: string;
}
interface Session {
  id?: string;
  messages: ChatMessage[];
  remaining: number;
}
type Problem = 'error' | 'limitConversation' | 'limitDaily';

const STORAGE_KEY = 'fp_chat';
const EMPTY: Session = { messages: [], remaining: LIMITS.messagesPerConversation };
/** Por debajo de esto (móviles, también en horizontal) el chat ocupa toda la pantalla */
const FLOATING = '(min-width: 768px) and (min-height: 500px)';

function readSession(): Session {
  try {
    return { ...EMPTY, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return EMPTY;
  }
}

function ChatIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.8A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}

export default function Chat({ lang, t }: { lang: LocaleCode; t: Dictionary['chat'] }) {
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(true);
  const [session, setSession] = useState<Session>(EMPTY);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const closed = problem === 'limitConversation' || problem === 'limitDaily' || session.remaining <= 0;
  const notice = problem ?? (session.remaining <= 0 ? 'limitConversation' : null);

  useEffect(() => {
    setSession(readSession());
    const query = window.matchMedia(FLOATING);
    const update = () => setFloating(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (session === EMPTY) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {}
  }, [session]);

  // Pantalla completa: sin scroll de fondo y ajustado a lo que deja libre el teclado
  useEffect(() => {
    if (!open || floating) return;
    const root = document.documentElement;
    const viewport = window.visualViewport;
    const fit = () => {
      const panel = panelRef.current;
      if (!panel || !viewport) return;
      panel.style.height = `${viewport.height}px`;
      panel.style.top = `${viewport.offsetTop}px`;
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
    };
    root.style.overflow = 'hidden';
    fit();
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    return () => {
      root.style.overflow = '';
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      panelRef.current?.style.removeProperty('height');
      panelRef.current?.style.removeProperty('top');
    };
  }, [open, floating]);

  // El botón «atrás» del móvil cierra el chat en vez de salir de la web
  useEffect(() => {
    if (!open) return;
    const onPop = () => setOpen(false);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [open]);

  // Al abrir, el foco va al chat. En táctil no se enfoca el campo: saltaría el teclado
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open) (floating && !closed ? inputRef : panelRef).current?.focus();
    else if (wasOpen.current) launcherRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [open, session.messages, sending, problem]);

  // El campo crece con el texto, hasta el máximo que marca el CSS
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = `${input.scrollHeight}px`;
  }, [draft, open]);

  function show() {
    if (!floating) history.pushState({ ...history.state, fpChat: true }, '');
    setOpen(true);
  }

  function hide() {
    if (history.state?.fpChat) history.back(); // lo cierra el evento popstate
    else setOpen(false);
  }

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || sending || closed) return;
    setSending(true);
    setProblem(null);
    setDraft('');
    setSession((s) => ({ ...s, messages: [...s.messages, { role: 'user', text }] }));

    // Si no hay respuesta, el texto vuelve al campo para reintentarlo
    const undo = (next: Problem, data?: ApiResponse) => {
      setProblem(next);
      setDraft((current) => current || text);
      setSession((s) => ({
        id: data?.conversationId ?? s.id,
        remaining: data?.remaining ?? s.remaining,
        messages: s.messages.slice(0, -1),
      }));
    };

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: session.id, message: text, lang, page: location.pathname }),
      });
      const data = (await response.json()) as ApiResponse;
      if (response.ok) {
        if (data.leadSent) trackLead('chat');
        setSession((s) => ({
          id: data.conversationId,
          remaining: data.remaining ?? s.remaining,
          messages: [
            ...s.messages,
            ...(data.leadSent ? [{ role: 'lead' as const, text: t.leadSent }] : []),
            ...(data.reply ? [{ role: 'assistant' as const, text: data.reply }] : []),
          ],
        }));
      } else if (response.status === 429) {
        undo(data.error === 'conversation' ? 'limitConversation' : 'limitDaily');
      } else {
        undo('error', data);
      }
    } catch {
      undo('error');
    } finally {
      setSending(false);
      if (floating) inputRef.current?.focus();
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  function onInputKey(event: KeyboardEvent) {
    // isComposing: Intro confirma un acento o un carácter compuesto, no envía
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    void send(draft);
  }

  function onPanelKey(event: KeyboardEvent) {
    if (event.key === 'Escape') hide();
    if (event.key !== 'Tab' || floating) return;
    // A pantalla completa el foco no debe irse a la página de detrás
    const items = panelRef.current!.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), textarea:not(:disabled)');
    const [first, last] = [items[0], items[items.length - 1]];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const bubble = 'max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]';
  const fromAssistant = `${bubble} self-start rounded-bl-md bg-white text-ink shadow-sm`;

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={show}
        aria-label={t.open}
        aria-haspopup="dialog"
        className="fixed right-4 bottom-4 z-30 flex h-14 min-w-14 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-deep text-white shadow-[0_8px_30px_rgba(4,29,56,0.35)] transition-colors hover:bg-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sky md:right-6 md:bottom-6 lg:px-5"
      >
        <ChatIcon className="h-6 w-6" />
        <span className="hidden text-[15px] font-medium lg:inline">{t.launcher}</span>
      </button>
    );
  }

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={!floating}
      aria-labelledby="chat-title"
      tabIndex={-1}
      onKeyDown={onPanelKey}
      className={`fixed z-[65] flex flex-col overflow-hidden bg-paper text-ink outline-none ${
        floating
          ? 'right-6 bottom-6 h-[min(620px,calc(100dvh-3rem))] w-[390px] animate-rise rounded-3xl shadow-[0_24px_70px_-12px_rgba(4,29,56,0.55)]'
          : 'inset-x-0 top-0 h-dvh'
      }`}
    >
      <header className="flex shrink-0 items-center gap-3 bg-ink px-4 py-3 text-white">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-sky">
          <ChatIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="chat-title" className="font-display truncate text-xl leading-tight font-semibold">{t.title}</h2>
          <p className="text-xs text-white/75">{t.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={hide}
          aria-label={t.close}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/10"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <div ref={listRef} role="log" aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-4">
        <p className={fromAssistant}>{t.greeting}</p>
        {session.messages.map((message, i) =>
          message.role === 'lead' ? (
            <p key={i} className="flex items-center gap-2.5 rounded-2xl border border-deep/25 bg-mist px-4 py-3 text-sm font-medium">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-deep" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {message.text}
            </p>
          ) : (
            <p key={i} className={message.role === 'user' ? `${bubble} self-end rounded-br-md bg-deep text-white` : fromAssistant}>
              {message.role === 'user' && <span className="sr-only">{t.you}: </span>}
              {message.text}
            </p>
          ),
        )}
        {sending && (
          <p className={`${fromAssistant} flex items-center gap-1.5 py-4`}>
            <span className="sr-only">{t.typing}</span>
            {[0, 150, 300].map((delay) => (
              <span key={delay} aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-deep/60" style={{ animationDelay: `${delay}ms` }} />
            ))}
          </p>
        )}
        {notice && (
          <div role="alert" className="rounded-2xl border border-ink/15 bg-white px-4 py-3 text-sm">
            <p>{t[notice]}</p>
            <div className="mt-3 flex gap-2">
              <a href={BUSINESS.phoneHref} className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-deep px-4 font-medium text-white">{t.call}</a>
              <a href={BUSINESS.whatsapp} target="_blank" rel="noopener" className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-deep px-4 font-medium text-deep">WhatsApp</a>
            </div>
          </div>
        )}
        {session.messages.length === 0 && !sending && !closed && (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {t.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => void send(suggestion)}
                className="min-h-11 cursor-pointer rounded-full border border-deep/40 bg-white px-4 text-sm text-deep transition-colors hover:bg-mist"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      <footer className="shrink-0 border-t border-ink/10 bg-white px-3 pt-3 pb-3">
        {!closed && (
          <form onSubmit={onSubmit} className="flex items-end gap-2">
            {/* 16 px como mínimo: con menos, iOS amplía la página al enfocar */}
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              maxLength={LIMITS.messageChars}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onInputKey}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              enterKeyHint="send"
              className="max-h-32 min-h-11 flex-1 resize-none rounded-3xl border border-ink/20 bg-paper px-4 py-2.5 text-base leading-snug outline-none placeholder:text-ink/60 focus:border-deep"
            />
            <button
              type="submit"
              aria-label={t.send}
              disabled={sending || !draft.trim()}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-deep text-white transition-colors hover:bg-ink disabled:cursor-default disabled:opacity-40"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </form>
        )}
        {!closed && (draft.length > LIMITS.messageChars * 0.8 || session.remaining <= 5) && (
          <p className="mt-2 flex justify-between gap-4 px-2 text-xs text-ink/75">
            <span>{session.remaining <= 5 && `${t.remaining} ${session.remaining}`}</span>
            <span>{draft.length > LIMITS.messageChars * 0.8 && `${draft.length}/${LIMITS.messageChars}`}</span>
          </p>
        )}
        <p className="mt-2 px-2 text-xs leading-snug text-ink/75">
          {t.sensitive}{' '}
          <a href={`${LEGAL_ROUTES[lang].notice.path}#${CHAT_LEGAL_ID}`} target="_blank" rel="noopener" className="text-deep underline underline-offset-2">{t.legalLink}</a>
        </p>
      </footer>
    </div>
  );
}
