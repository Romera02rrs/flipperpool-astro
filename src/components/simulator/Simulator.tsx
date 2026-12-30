import { useCallback, useEffect, useReducer, useRef, useState, type PointerEvent } from 'react';
import dolphin from '../../assets/simulator/dolphin.webp';
import { BUSINESS } from '../../business';
import type { LocaleCode } from '../../i18n';
import type { SimulatorTexts } from '../../i18n/simulator';
import { buttonClass, Icon } from './controls';
import { DEFAULT_DESIGN, DEFAULT_PLACEMENT, MIN_BELOW_HORIZON, summarize, type Design, type Placement } from './design';
import { GARDENS, type GardenId } from './gardens';
import { finalImage, loadImage, readPhoto } from './photo';
import QuoteForm from './QuoteForm';
import type { Photo, PoolScene } from './scene/PoolScene';
import { ExtrasStep, GardenStep, MovePanel, PlaceStep, PoolStep, TileStep } from './steps';

const STEPS = ['garden', 'place', 'pool', 'tile', 'extras', 'result'] as const;
const PLACE = STEPS.indexOf('place');
const POOL = STEPS.indexOf('pool');
const RESULT = STEPS.indexOf('result');

type State = {
  step: number;
  garden: GardenId | 'own';
  aspect: number;
  design: Design;
  placement: Placement;
  /** Colocación inicial en esta foto, para poder volver a ella */
  home: Placement;
  night: boolean;
};

type Action =
  | { type: 'step'; step: number }
  | { type: 'photo'; garden: GardenId | 'own'; aspect: number; placement: Placement }
  | { type: 'design'; change: Partial<Design> }
  | { type: 'place'; placement: Placement }
  | { type: 'night'; night: boolean }
  | { type: 'restart' };

const INITIAL: State = {
  step: 0,
  garden: GARDENS[0].id,
  aspect: 1.5,
  design: DEFAULT_DESIGN,
  placement: DEFAULT_PLACEMENT,
  home: DEFAULT_PLACEMENT,
  night: false,
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'step':
      return { ...state, step: clamp(action.step, 0, RESULT) };
    case 'photo':
      return { ...state, garden: action.garden, aspect: action.aspect, placement: action.placement, home: action.placement };
    case 'design': {
      const { light } = action.change;
      // Los focos solo lucen de noche: al elegirlos se hace de noche, y al quitarlos, de día
      return { ...state, design: { ...state.design, ...action.change }, night: light ? light !== 'none' : state.night };
    }
    case 'place': {
      const p = action.placement;
      return {
        ...state,
        placement: {
          ...p,
          x: clamp(p.x, 0.02, 0.98),
          y: clamp(p.y, p.horizon + MIN_BELOW_HORIZON, 1.05),
          scale: clamp(p.scale, 0.15, 4),
        },
      };
    }
    case 'night':
      return { ...state, night: action.night };
    case 'restart':
      return INITIAL;
  }
}

export default function Simulator({ lang, t }: { lang: LocaleCode; t: SimulatorTexts }) {
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const { step, garden, aspect, design, placement, night } = state;
  const [status, setStatus] = useState<'loading' | 'ready' | 'unsupported'>('loading');
  const [photoError, setPhotoError] = useState(false);
  const [asking, setAsking] = useState(false);
  const [quoting, setQuoting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [canShare, setCanShare] = useState(false);

  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const scene = useRef<PoolScene | null>(null);
  const logo = useRef<HTMLImageElement | null>(null);
  const request = useRef(0);
  const drag = useRef<{ x: number; y: number; from: Placement } | null>(null);

  const showPhoto = useCallback(async (id: GardenId | 'own', source: Promise<Photo>, at: Omit<Placement, 'scale'>) => {
    const turn = ++request.current;
    try {
      const photo = await source;
      // Si entretanto se ha elegido otra foto, manda la última
      if (turn !== request.current || !scene.current) return;
      const [width, height] = photo instanceof HTMLImageElement ? [photo.naturalWidth, photo.naturalHeight] : [photo.width, photo.height];
      scene.current.setPhoto(photo, width / height);
      const start = { ...at, scale: scene.current.fittedScale({ ...at, scale: 1 }) };
      dispatch({ type: 'photo', garden: id, aspect: width / height, placement: start });
      setPhotoError(false);
    } catch {
      if (turn === request.current) setPhotoError(true);
    }
  }, []);

  const showGarden = useCallback(
    (id: GardenId) => {
      const { photo, at } = GARDENS.find((g) => g.id === id)!;
      return showPhoto(id, loadImage(photo), at);
    },
    [showPhoto],
  );

  // El motor 3D pesa: se descarga aparte, solo en esta página
  useEffect(() => {
    let alive = true;
    let cleanup = () => {};
    (async () => {
      try {
        const [{ PoolScene }, image] = await Promise.all([import('./scene/PoolScene'), loadImage(dolphin.src)]);
        if (!alive || !canvas.current) return;
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const engine = new PoolScene(canvas.current, image, still);
        scene.current = engine;
        logo.current = image;

        const element = canvas.current;
        const resize = new ResizeObserver(() => {
          const ratio = Math.min(devicePixelRatio, 2, 1600 / Math.max(element.clientWidth, 1));
          if (element.clientWidth) engine.resize(Math.round(element.clientWidth * ratio), Math.round(element.clientHeight * ratio));
        });
        resize.observe(element);
        // Un dedo sobre la piscina la mueve; en el resto de la foto, sigue bajando por la página
        const grab = (event: TouchEvent) => {
          const { left, top, width, height } = element.getBoundingClientRect();
          const { clientX, clientY } = event.touches[0];
          if (event.touches.length === 1 && engine.hits((clientX - left) / width, (clientY - top) / height)) event.preventDefault();
        };
        element.addEventListener('touchstart', grab, { passive: false });
        const visible = new IntersectionObserver(([entry]) => (entry.isIntersecting ? engine.start() : engine.stop()));
        visible.observe(element);
        cleanup = () => {
          resize.disconnect();
          visible.disconnect();
          element.removeEventListener('touchstart', grab);
          engine.dispose();
          scene.current = null;
        };
        await showGarden(GARDENS[0].id);
        if (alive) setStatus('ready');
      } catch (error) {
        console.error(error);
        if (alive) setStatus('unsupported');
      }
    })();
    return () => {
      alive = false;
      cleanup();
    };
  }, [showGarden]);

  useEffect(() => scene.current?.setDesign(design), [design, status]);
  useEffect(() => scene.current?.setPlacement(placement), [placement, status]);
  useEffect(() => scene.current?.setNight(night), [night, status]);

  useEffect(() => {
    const file = new File([''], 'piscina.jpg', { type: 'image/jpeg' });
    setCanShare(!!navigator.canShare?.({ files: [file] }));
  }, []);

  const go = (next: number) => {
    dispatch({ type: 'step', step: next });
    setQuoting(false);
    setFailed(false);
    setAsking(false);
    // Tras pintar el paso nuevo: arriba del todo y con el lector de pantalla en su título
    requestAnimationFrame(() => {
      root.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      heading.current?.focus({ preventScroll: true });
    });
  };

  const restart = () => {
    dispatch({ type: 'restart' });
    showGarden(GARDENS[0].id);
    go(0);
  };

  const change = (next: Partial<Design>) => dispatch({ type: 'design', change: next });
  const place = (next: Placement) => dispatch({ type: 'place', placement: next });

  // Se puede mover en todos los pasos. Con el dedo, fuera de su paso hay que tocar la propia piscina
  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!event.isPrimary) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const onPool = scene.current?.hits((event.clientX - left) / width, (event.clientY - top) / height);
    if (step !== PLACE && event.pointerType !== 'mouse' && !onPool) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, from: placement };
  };
  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drag.current || !event.isPrimary) return;
    const { width, height } = event.currentTarget.getBoundingClientRect();
    const { x, y, from } = drag.current;
    place({ ...from, x: from.x + (event.clientX - x) / width, y: from.y + (event.clientY - y) / height });
  };
  const onPointerEnd = () => {
    drag.current = null;
  };

  const image = () => finalImage(scene.current!, aspect, logo.current!, t.approximate);

  const save = async () => {
    setFailed(false);
    try {
      const url = URL.createObjectURL(await image());
      const link = document.createElement('a');
      link.href = url;
      link.download = 'mi-piscina-flipper-pool.jpg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setFailed(true);
    }
  };

  const share = async () => {
    setFailed(false);
    try {
      const file = new File([await image()], 'mi-piscina-flipper-pool.jpg', { type: 'image/jpeg' });
      await navigator.share({ files: [file], text: t.result.shareText });
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setFailed(true); // cerrar el menú no es un error
    }
  };

  const summary = summarize(design, t);
  const name = STEPS[step];
  const texts = t.steps[name];
  const moving = { t, placement, onMove: place, onReset: () => place(state.home) };
  const call = (
    <a href={BUSINESS.phoneHref} className="font-semibold whitespace-nowrap text-deep underline underline-offset-4">
      {BUSINESS.phone}
    </a>
  );

  if (status === 'unsupported') {
    return (
      // Alto de una pantalla: si no, el pie sube de golpe al cambiar el simulador por este aviso
      <p className="mx-auto min-h-svh max-w-2xl px-5 py-10 text-xl leading-relaxed">
        {t.unsupported} {call}
      </p>
    );
  }

  return (
    <section
      ref={root}
      className="mx-auto max-w-7xl px-4 pb-32 md:px-8 lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start lg:gap-10 lg:pb-12"
    >
      {/* La imagen, siempre a la vista. No se fija en pantallas muy bajas ni, en el móvil, al rellenar el formulario:
          con el teclado abierto lo taparía todo. En svh, para que no cambie de tamaño al esconderse la barra del navegador */}
      <div className={`sticky top-0 z-10 -mx-4 bg-paper px-4 py-2 [--stage:42svh] md:-mx-8 md:px-8 lg:top-4 lg:mx-0 lg:px-0 lg:[--stage:80svh] [@media(max-height:480px)]:static ${quoting ? 'max-lg:static' : ''}`}>
        <div
          className="relative mx-auto overflow-hidden rounded-2xl bg-mist shadow-lg shadow-ink/15"
          style={{ aspectRatio: aspect, width: `min(100%, calc(var(--stage) * ${aspect}))` }}
        >
          <canvas
            ref={canvas}
            role="img"
            aria-label={`${t.imageAlt} ${summary.map((s) => s.value).join(', ')}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            className={`absolute inset-0 h-full w-full cursor-move select-none ${step === PLACE ? 'touch-none' : ''}`}
          />
          {status === 'loading' ? (
            <p role="status" className="absolute inset-0 flex items-center justify-center text-xl font-medium">
              {t.loading}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => dispatch({ type: 'night', night: !night })}
              className="absolute top-2 right-2 flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-white/95 px-4 text-lg font-medium text-ink shadow-md focus-visible:outline-3 focus-visible:outline-deep"
            >
              <Icon className="h-6 w-6">
                {night ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" />
                  </>
                ) : (
                  <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
                )}
              </Icon>
              {night ? t.day : t.night}
            </button>
          )}
        </div>
        <p className="pt-1 text-center text-base text-ink/75">{t.approximate}</p>
      </div>

      <div className="pt-4 lg:pt-2">
        {step < RESULT && (
          <div className="mb-3">
            <p className="text-lg font-medium text-deep">
              {t.step.replace('{n}', String(step + 1)).replace('{total}', String(RESULT))}
            </p>
            <div className="mt-2 flex gap-1.5" aria-hidden="true">
              {STEPS.slice(0, RESULT).map((key, i) => (
                <span key={key} className={`h-2 flex-1 rounded-full ${i <= step ? 'bg-deep' : 'bg-ink/15'}`} />
              ))}
            </div>
          </div>
        )}
        <h2 ref={heading} tabIndex={-1} className="font-display text-3xl leading-tight font-semibold outline-none md:text-4xl">
          {texts.title}
        </h2>
        <p className="mt-2 mb-6 text-lg leading-snug text-ink/80 md:text-xl">{texts.hint}</p>

        {step === 0 && (
          <GardenStep
            t={t}
            selected={garden}
            error={photoError}
            onGarden={showGarden}
            onFile={(file) => showPhoto('own', readPhoto(file), { x: 0.5, y: 0.76, horizon: 0.42, rotation: 0 })}
          />
        )}
        {step === PLACE && <PlaceStep {...moving} />}
        {step > PLACE && step < RESULT && <MovePanel key={step} {...moving} />}
        {name === 'pool' && <PoolStep t={t} design={design} onChange={change} />}
        {name === 'tile' && <TileStep t={t} design={design} onChange={change} />}
        {name === 'extras' && <ExtrasStep t={t} design={design} onChange={change} />}
        {step === RESULT && (
          <>
            <div className="grid gap-3">
              {!quoting && (
                <button type="button" onClick={() => setQuoting(true)} className={buttonClass('primary')}>
                  {t.result.quote}
                </button>
              )}
              <div className={`grid gap-3 ${canShare ? 'grid-cols-2' : ''}`}>
                <button type="button" onClick={save} className={buttonClass('secondary')}>
                  {t.result.save}
                </button>
                {canShare && (
                  <button type="button" onClick={share} className={buttonClass('secondary')}>
                    {t.result.share}
                  </button>
                )}
              </div>
              <MovePanel {...moving} />
            </div>
            <p role="alert" className={failed ? 'mt-3 text-lg font-medium text-red-800' : ''}>
              {failed && t.result.failed}
            </p>
            {quoting && <QuoteForm t={t} lang={lang} design={design} image={image} />}
            <h3 className="mt-8 mb-2 text-xl font-semibold">{t.result.summary}</h3>
            <dl className="text-lg">
              {summary.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-6 border-b border-ink/10 py-2">
                  <dt className="text-ink/75">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}

        <div className="fixed inset-x-0 bottom-0 z-20 flex gap-3 border-t border-ink/15 bg-white p-3 lg:static lg:mt-8 lg:border-0 lg:bg-transparent lg:p-0">
          {step > 0 && (
            <button type="button" onClick={() => go(step === RESULT ? POOL : step - 1)} className={`${buttonClass('quiet')} flex-1`}>
              {step === RESULT ? t.result.change : t.back}
            </button>
          )}
          {step < RESULT && (
            <button type="button" onClick={() => go(step + 1)} disabled={status !== 'ready'} className={`${buttonClass('primary')} flex-2`}>
              {step === RESULT - 1 ? t.finish : t.next}
            </button>
          )}
        </div>

        <div className="mt-8 border-t border-ink/15 pt-5 text-lg">
          {asking ? (
            <div role="group" aria-label={t.restartAsk} className="rounded-2xl bg-mist p-4">
              <p className="mb-3 font-medium">{t.restartAsk}</p>
              <div className="grid gap-3">
                <button type="button" onClick={restart} className={buttonClass('primary')}>
                  {t.restartYes}
                </button>
                <button type="button" onClick={() => setAsking(false)} className={buttonClass('quiet')}>
                  {t.restartNo}
                </button>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setAsking(true)} className="min-h-12 cursor-pointer text-deep underline underline-offset-4">
              {t.restart}
            </button>
          )}
          <p className="mt-3">
            {t.help} {call}
          </p>
        </div>
      </div>
    </section>
  );
}
