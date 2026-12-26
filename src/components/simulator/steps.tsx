import { useRef, type ReactNode } from 'react';
import dolphin from '../../assets/simulator/dolphin.webp';
import type { SimulatorTexts } from '../../i18n/simulator';
import {
  cleanInitials,
  LENGTH,
  LEVELS,
  LIGHTS,
  MOTIFS,
  SHAPES,
  TILES,
  tilt,
  WIDTH,
  type Design,
  type Placement,
} from './design';
import { buttonClass, Choices, Icon, Toggle } from './controls';
import { GARDENS, type GardenId } from './gardens';
import { poolOutline } from './scene/outline';
import { PALETTES } from './scene/tiles';

type DesignProps = { t: SimulatorTexts; design: Design; onChange: (change: Partial<Design>) => void };

export function GardenStep({
  t,
  selected,
  error,
  onGarden,
  onFile,
}: {
  t: SimulatorTexts;
  selected: GardenId | 'own';
  error: boolean;
  onGarden: (id: GardenId) => void;
  onFile: (file: File) => void;
}) {
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const input = (ref: typeof camera, capture?: 'environment') => (
    <input
      ref={ref}
      type="file"
      accept="image/*"
      capture={capture}
      hidden
      onChange={(e) => {
        const file = e.target.files?.[0];
        e.target.value = ''; // para poder elegir la misma foto otra vez
        if (file) onFile(file);
      }}
    />
  );

  return (
    <>
      {input(camera, 'environment')}
      {input(gallery)}
      <div className="grid gap-3">
        {/* Solo donde se toca con el dedo: en un ordenador no hay cámara que abrir */}
        <button type="button" onClick={() => camera.current?.click()} className={`${buttonClass('primary')} pointer-fine:hidden`}>
          <Icon>
            <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </Icon>
          {t.photo.camera}
        </button>
        <button type="button" onClick={() => gallery.current?.click()} className={buttonClass('secondary')}>
          <Icon>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="m3 16 5-5 5 5 3-3 5 5" />
            <circle cx="15.5" cy="9" r="1.5" />
          </Icon>
          {t.photo.gallery}
        </button>
      </div>
      <div aria-live="polite">
        {error && <p className="mt-4 rounded-xl bg-red-50 p-4 text-lg font-medium text-red-800">{t.photo.error}</p>}
        {selected === 'own' && !error && <p className="mt-4 text-lg font-semibold text-deep">✓ {t.photo.own}</p>}
      </div>
      <p className="mt-4 text-lg">{t.photo.tip}</p>
      <p className="mt-2 text-lg text-ink/75">{t.photo.private}</p>
      <div className="mt-7">
        <Choices
          legend={t.photo.examples}
          value={selected === 'own' ? null : selected}
          onChange={onGarden}
          options={GARDENS.map(({ id, thumb }) => ({
            value: id,
            label: t.gardens[id],
            picture: <img src={thumb} alt="" width="420" height="280" className="w-full rounded-lg" />,
          }))}
        />
      </div>
    </>
  );
}

function Outline({ shape }: { shape: Design['shape'] }) {
  const points = poolOutline(shape, LENGTH, shape === 'ell' ? WIDTH * 0.9 : WIDTH).map((p) => p.map((v) => v.toFixed(2)).join(',')).join(' ');
  return (
    <svg viewBox="-4.6 -2.6 9.2 5.2" className="h-16 w-full" aria-hidden="true">
      <polygon points={points} fill="var(--color-sky)" stroke="var(--color-deep)" strokeWidth="0.16" strokeLinejoin="round" />
    </svg>
  );
}

/** La piscina en corte: a ras de suelo o asomando con su murito. */
function LevelPicture({ raised }: { raised: boolean }) {
  return (
    <svg viewBox="0 0 80 36" className="h-14 w-full" aria-hidden="true" stroke="var(--color-deep)" strokeWidth="2.5" strokeLinejoin="round">
      <path d={raised ? 'M20 9h40v23H20z' : 'M20 20h40v12H20z'} fill="var(--color-sky)" stroke="none" />
      <path d={raised ? 'M20 4v28h40V4' : 'M20 16v16h40V16'} fill="none" />
      {raised && <path d="M12 4h8v12h-8zM60 4h8v12h-8z" fill="#d8bf98" />}
      <path d="M1 16h19M60 16h19" />
    </svg>
  );
}

export function PoolStep({ t, design, onChange }: DesignProps) {
  return (
    <>
      <Choices
        legend={t.labels.shape}
        value={design.shape}
        onChange={(shape) => onChange({ shape })}
        options={SHAPES.map((shape) => ({ value: shape, label: t.shape[shape], picture: <Outline shape={shape} /> }))}
      />
      <Choices
        legend={t.labels.level}
        value={design.level}
        onChange={(level) => onChange({ level })}
        options={LEVELS.map((level) => ({
          value: level,
          label: t.level[level],
          detail: t.levelHints[level],
          picture: <LevelPicture raised={level === 'raised'} />,
        }))}
      />
    </>
  );
}

const MOTIF_PICTURES: Record<Design['motif'], ReactNode> = {
  none: (
    <Icon className="h-14 w-14 text-ink/50">
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <path d="m6 18 12-12" strokeWidth="1.5" />
    </Icon>
  ),
  dolphin: <img src={dolphin.src} alt="" width="56" height="56" className="h-14 w-14" />,
  compass: (
    <svg viewBox="-12 -12 24 24" className="h-14 w-14" aria-hidden="true">
      <circle r="8" fill="none" stroke="var(--color-deep)" strokeWidth="1.2" />
      <path d="M0-11 2.2-2.2 11 0 2.2 2.2 0 11-2.2 2.2-11 0-2.2-2.2z" fill="var(--color-deep)" />
    </svg>
  ),
  initials: (
    <span aria-hidden="true" className="font-display flex h-14 items-center text-4xl font-bold text-deep">
      AB
    </span>
  ),
};

export function TileStep({ t, design, onChange }: DesignProps) {
  return (
    <>
      <Choices
        legend={t.labels.tile}
        value={design.tile}
        onChange={(tile) => onChange({ tile })}
        columns="grid-cols-2 sm:grid-cols-3"
        options={TILES.map((tile) => ({
          value: tile,
          label: t.tile[tile],
          picture: (
            <span
              aria-hidden="true"
              className="h-14 w-full rounded-lg border border-ink/25"
              style={{
                backgroundColor: PALETTES[tile].tones[0],
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px)',
                backgroundSize: '11px 11px',
              }}
            />
          ),
        }))}
      />
      <Choices
        legend={t.labels.motif}
        value={design.motif}
        onChange={(motif) => onChange({ motif })}
        options={MOTIFS.map((motif) => ({ value: motif, label: t.motif[motif], picture: MOTIF_PICTURES[motif] }))}
      />
      {design.motif === 'initials' && (
        <label className="mt-4 block text-xl font-semibold">
          {t.labels.initials}
          <input
            type="text"
            value={design.initials}
            onChange={(e) => onChange({ initials: cleanInitials(e.target.value) })}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="mt-2 block h-16 w-32 rounded-2xl border-2 border-ink/40 bg-white text-center text-3xl font-semibold uppercase outline-none focus:border-deep"
          />
        </label>
      )}
      <div className="mt-7">
        <Toggle label={t.labels.border} hint={t.hints.border} checked={design.border} onChange={(border) => onChange({ border })} yes={t.yes} no={t.no} />
      </div>
    </>
  );
}

const LIGHT_DOTS: Record<Design['light'], string> = {
  none: 'transparent',
  white: '#fff6dc',
  blue: '#1d5cff',
  green: '#18c964',
  purple: '#8b2bff',
  red: '#f0222f',
};

export function ExtrasStep({ t, design, onChange }: DesignProps) {
  return (
    <>
      {(['beach', 'bench', 'steps', 'overflow'] as const).map((key) => (
        <Toggle key={key} label={t.labels[key]} hint={t.hints[key]} checked={design[key]} onChange={(on) => onChange({ [key]: on })} yes={t.yes} no={t.no} />
      ))}
      <div className="mt-7">
        <Choices
          legend={t.labels.light}
          value={design.light}
          onChange={(light) => onChange({ light })}
          columns="grid-cols-2 sm:grid-cols-3"
          options={LIGHTS.map((light) => ({
            value: light,
            label: t.light[light],
            picture: (
              <span aria-hidden="true" className="h-10 w-10 rounded-full border-2 border-ink/40" style={{ backgroundColor: LIGHT_DOTS[light] }} />
            ),
          }))}
        />
      </div>
    </>
  );
}

const ARROW = <path d="M12 20V4m-7 7 7-7 7 7" />;
const TURN = <path d="M4 5v6h6M4.5 11a8 8 0 1 1-.4 4" />;

type PlaceProps = {
  t: SimulatorTexts;
  placement: Placement;
  onMove: (placement: Placement) => void;
  onReset: () => void;
};

/** Los botones de colocar, plegados, para tenerlos a mano en los demás pasos. */
export function MovePanel(props: PlaceProps) {
  return (
    <details className="group/move mb-7">
      <summary className={`${buttonClass('secondary')} list-none [&::-webkit-details-marker]:hidden`}>
        <Icon>
          <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
        </Icon>
        <span className="group-open/move:hidden">{props.t.place.open}</span>
        <span className="hidden group-open/move:inline">{props.t.place.close}</span>
      </summary>
      <div className="mt-5 sm:rounded-2xl sm:bg-mist sm:p-4">
        <PlaceStep {...props} />
      </div>
    </details>
  );
}

export function PlaceStep({ t, placement, onMove, onReset }: PlaceProps) {
  const p = placement;
  const round = `${buttonClass('quiet')} aspect-square w-full max-w-20 !p-0`;
  const arrow = (label: string, turn: string, next: Placement, area: string) => (
    <button type="button" aria-label={label} title={label} onClick={() => onMove(next)} className={`${round} ${area}`}>
      <Icon className={`h-9 w-9 ${turn}`}>{ARROW}</Icon>
    </button>
  );
  const action = (label: string, icon: ReactNode, next: Placement) => (
    <button type="button" onClick={() => onMove(next)} className={buttonClass('quiet')}>
      {icon}
      {label}
    </button>
  );

  return (
    <>
      <h3 className="mb-3 text-xl font-semibold">{t.place.move}</h3>
      <div className="mx-auto grid max-w-64 grid-cols-3 gap-2">
        {arrow(t.place.up, '', { ...p, y: p.y - 0.025 }, 'col-start-2')}
        {arrow(t.place.left, '-rotate-90', { ...p, x: p.x - 0.03 }, 'col-start-1 row-start-2')}
        {arrow(t.place.right, 'rotate-90', { ...p, x: p.x + 0.03 }, 'col-start-3 row-start-2')}
        {arrow(t.place.down, 'rotate-180', { ...p, y: p.y + 0.025 }, 'col-start-2 row-start-3')}
      </div>

      <h3 className="mt-7 mb-3 text-xl font-semibold">{t.place.rotate}</h3>
      <div className="grid grid-cols-2 gap-3">
        {action(t.place.rotateLeft, <Icon>{TURN}</Icon>, { ...p, rotation: p.rotation + 10 })}
        {action(t.place.rotateRight, <Icon className="h-7 w-7 -scale-x-100">{TURN}</Icon>, { ...p, rotation: p.rotation - 10 })}
      </div>

      <h3 className="mt-7 mb-3 text-xl font-semibold">{t.place.adjust}</h3>
      <div className="grid grid-cols-2 gap-3">
        {action(t.place.smaller, <Icon><path d="M5 12h14" /></Icon>, { ...p, scale: p.scale / 1.1 })}
        {action(t.place.bigger, <Icon><path d="M12 5v14M5 12h14" /></Icon>, { ...p, scale: p.scale * 1.1 })}
        {action(t.place.above, null, tilt(p, p.horizon - 0.06))}
        {action(t.place.front, null, tilt(p, p.horizon + 0.06))}
      </div>
      <button type="button" onClick={onReset} className="mt-5 min-h-12 cursor-pointer text-lg text-deep underline underline-offset-4">
        {t.place.reset}
      </button>
    </>
  );
}
