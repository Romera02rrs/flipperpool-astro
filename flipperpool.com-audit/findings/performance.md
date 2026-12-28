# Performance (CWV): 93/100

**Funciona:** Lighthouse móvil 100 en 3 de 3 pasadas: LCP 1,1 s, TBT 0 ms, CLS 0,002; Escritorio 100, con LCP 0,3 s; Recursos con caché de un año.

#### [Medium] La portada descarga 2,8 MB en móvil
1.988 KiB son ahorrables en imágenes, según Lighthouse. No penaliza el LCP, pero sí el consumo de datos. pool-3.jpg (299 kB) se carga de entrada como fondo CSS de las reseñas.

- **Arreglo:** Servir imágenes adaptadas al tamaño y cargar el fondo de reseñas en diferido.
- **Comprobar:** Lighthouse móvil por debajo de 1.000 KiB en total
- **Dónde y esfuerzo:** Codebase/CMS, Medium

