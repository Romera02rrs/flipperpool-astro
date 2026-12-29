import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

export function SectionTag({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <Reveal>
      <span
        className={`inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.35em] uppercase ${
          light ? 'text-sky' : 'text-deep'
        }`}
      >
        <span className={`h-px w-10 ${light ? 'bg-sky' : 'bg-deep'}`} />
        {children}
        <span className={`h-px w-10 ${light ? 'bg-sky' : 'bg-deep'}`} />
      </span>
    </Reveal>
  );
}

export function Counter({
  value,
  suffix = '',
  duration = 2000,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(value); // el HTML del servidor lleva la cifra real

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/** Dos olas iguales seguidas (viewBox de 2880 × 90): al desplazarla la mitad, encaja y no da saltos. */
export const WAVE =
  'M0,48 C240,130 480,-30 720,42 C960,114 1200,-34 1440,48 C1680,130 1920,-30 2160,42 C2400,114 2640,-34 2880,48';

/**
 * Onda en movimiento para separar secciones. Solo se desliza de lado, que no obliga a repintar.
 * El ancho mínimo mantiene la misma forma en pantallas estrechas, donde si no se vería muy empinada.
 * Sobresale 1 px de la sección: si no, con el zoom o el escalado de pantalla se cuela el fondo por
 * el borde y se ve como una línea.
 */
export function WaveDivider({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-[50px] overflow-hidden md:h-[90px] ${flip ? '-top-px rotate-180' : 'top-px'}`}
    >
      <svg
        viewBox="0 0 2880 90"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 h-full w-[200%] min-w-[1600px] animate-[marquee_30s_linear_infinite] md:min-w-[2880px] md:animate-[marquee_15s_linear_infinite]"
      >
        <path d={`${WAVE} L2880,90 L0,90 Z`} fill={fill} />
      </svg>
    </div>
  );
}
