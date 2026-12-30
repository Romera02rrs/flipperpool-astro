# Performance (CWV): flipperpool.com (30-12-2026)

**Nota: 88/100.** La carga es excelente. Resta un salto de la cabecera en las 28 páginas interiores a 390 y 393 px, que Lighthouse no ve porque mide a 412 px. También faltan datos de usuarios reales. Antes: 93, sin haber medido ese salto.

Lighthouse 13.8.0 en local, perfil móvil estándar. Las cifras de la portada son tres pasadas sin nada más en marcha.

| Página | Rendimiento | LCP (s) | TBT (ms) | CLS | Peso (KiB) |
|---|---|---|---|---|---|
| Portada, móvil (3 pasadas) | 98-100 | 1,07 | 26-148 | 0,0007 | 1069 |
| Portada, escritorio | 100 | 0,31 | 10 | 0,005 | 1289 |
| Construcción, móvil | 100 | 1,10 | 0 | 0,001 | 195 |
| Precio, móvil | 100 | 1,07 | 0 | 0,001 | 198 |
| Portada en inglés, móvil (1 pasada, en paralelo con otras) | 98 | 1,08 | 144 | 0,015 | 1068 |
| Simulador, móvil, WebGL por software (3 pasadas) | no válida | 0,92 | no válido (4.621-6.510) | 0,010 | 717 |

## Qué funciona

- La portada en móvil baja de 2,8 MB a 1,07 MB desde el 25 de diciembre
- LCP de 1,07 s en móvil (bueno: menos de 2,5 s)
- La portada no da saltos al cargar (CLS de 0,04 o menos entre 360 y 412 px, en español y alemán)
- Páginas de servicio de unos 200 KiB

## Hallazgos

### 1. [Medium] En muchos móviles, las páginas interiores dan un salto al cargar

La cabecera sale primero en dos filas y, cuando llega la letra, pasa a una: toda la página sube 52 px de golpe. Pasa en la primera visita, a 390 y 393 px de ancho, que es el de la mayoría de los iPhone recientes y de bastantes Android. Google pide un CLS de 0,1 o menos.

- Prueba: Chromium con red lenta simulada en la web publicada: CLS de 0,23 a 0,25 en reforma, precio (inglés), simulador y aviso legal. A 360, 375 y 412 px se queda en 0,03 o menos. Las 28 páginas interiores usan la misma cabecera (src/components/PageHeader.astro). Sin probar en un iPhone real.
- Qué hacer: Que el número de filas dependa del ancho de la pantalla y no del de la letra. Incluido y probado en fixes/06: baja a 0,02 en esos anchos.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: CLS por debajo de 0,1 en /reforma-piscinas/ a 390 px, con la caché vacía.

### 2. [Low] Sin WebGL, la página del simulador da un salto (CLS 0,25)

El servidor pinta el simulador entero y, si el navegador no puede dibujar en 3D, se cambia por una frase y el pie sube de golpe. Con WebGL no pasa. Afecta a pocos visitantes y a pruebas automáticas sin gráficos.

- Prueba: Sin WebGL, con red y CPU lentas: 0,255 en la web publicada y 0,011 con el arreglo, en la misma prueba. src/components/simulator/Simulator.tsx:255.
- Qué hacer: Dar al aviso el alto de una pantalla (min-h-svh). Incluido y probado en fixes/06.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: CLS por debajo de 0,1 en /simulador/ con WebGL desactivado.

### 3. [Info] El trabajo de CPU del simulador está sin medir en un móvil real

El laboratorio no tiene tarjeta gráfica y dibuja el 3D con el procesador, así que su tiempo de bloqueo no dice nada de un móvil.

- Prueba: TBT de 4,6 a 6,5 s en tres pasadas con WebGL por software. LCP (0,92 s) y CLS (0,010) sí son buenos.
- Qué hacer: Probarlo en un Android de gama media: que girar y mover la piscina vaya fluido.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: Prueba manual sin tirones.

### 4. [Info] No hay datos de usuarios reales

Las cifras son de laboratorio. Google usa las de visitantes reales, que solo aparecen con tráfico suficiente.

- Prueba: Sin clave de la API de CrUX ni de PageSpeed en este equipo.
- Qué hacer: Mirar «Métricas web principales» en Search Console dentro de unas semanas.
- Esfuerzo: Low. Dónde: Off-Site Accounts.
- Cómo comprobarlo: El informe de Search Console muestra datos.

## Qué pasó con lo del 25 de diciembre

- La portada descarga 2,8 MB en móvil: Resuelto: 1,07 MB

## Sin comprobar

- INP con usuarios reales
- Simulador en un móvil con tarjeta gráfica
- Safari
