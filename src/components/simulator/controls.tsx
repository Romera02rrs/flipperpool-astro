import type { ReactNode } from 'react';

/** Piezas grandes y legibles: mínimo 56 px de alto y 18 px de letra. */
const focusRing = 'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-deep';

const BUTTON = {
  primary: 'bg-deep text-white hover:bg-ink',
  secondary: 'border-2 border-deep bg-white text-deep hover:bg-mist',
  quiet: 'border-2 border-ink/25 bg-white text-ink hover:border-deep hover:text-deep',
};

export const buttonClass = (kind: keyof typeof BUTTON) =>
  `flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-2xl px-5 py-3 text-center text-lg leading-tight font-medium transition-colors disabled:cursor-wait disabled:opacity-60 ${focusRing} ${BUTTON[kind]}`;

export function Icon({ children, className = 'h-7 w-7' }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Tick() {
  return (
    <span className="absolute top-2 right-2 hidden h-7 w-7 items-center justify-center rounded-full bg-deep text-white group-has-checked:flex">
      <Icon className="h-4.5 w-4.5">
        <path d="M20 6 9 17l-5-5" strokeWidth="3" />
      </Icon>
    </span>
  );
}

const card = `group relative flex cursor-pointer rounded-2xl border-2 border-ink/20 bg-white text-lg leading-tight text-ink transition-colors hover:border-deep/60 has-checked:border-deep has-checked:bg-mist has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-deep`;

type Option<T extends string> = { value: T; label: string; detail?: string; picture?: ReactNode };

/** Grupo de opciones con dibujo y nombre. Por dentro son botones de radio, así que también va con teclado. */
export function Choices<T extends string>({
  legend,
  value,
  options,
  onChange,
  columns = 'grid-cols-2',
}: {
  legend: string;
  value: T | null;
  options: Option<T>[];
  onChange: (value: T) => void;
  columns?: string;
}) {
  return (
    <fieldset className="mt-7 first:mt-0">
      <legend className="mb-3 text-xl font-semibold text-ink">{legend}</legend>
      <div className={`grid gap-3 ${columns}`}>
        {options.map((option) => (
          <label key={option.value} className={`${card} min-h-14 flex-col items-center justify-center gap-2 p-3 text-center`}>
            <input
              type="radio"
              name={legend}
              className="sr-only"
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.picture}
            <span className="font-medium">{option.label}</span>
            {option.detail && <span className="text-base text-ink/75">{option.detail}</span>}
            <Tick />
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Toggle({
  label,
  hint,
  checked,
  onChange,
  yes,
  no,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  yes: string;
  no: string;
}) {
  return (
    <label className={`${card} mt-3 items-center justify-between gap-4 p-4`}>
      <span>
        <span className="block text-xl font-semibold">{label}</span>
        <span className="mt-1 block text-lg text-ink/75">{hint}</span>
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden="true"
        className="flex h-12 min-w-16 shrink-0 items-center justify-center rounded-xl border-2 border-ink/30 px-3 font-semibold group-has-checked:border-deep group-has-checked:bg-deep group-has-checked:text-white"
      >
        {checked ? yes : no}
      </span>
    </label>
  );
}
