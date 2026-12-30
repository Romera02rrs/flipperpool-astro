# Calidad del contenido (30-12-2026)

> Revisado el 30 de diciembre con lo que el propietario ya había decidido y con sus capturas de Search Console.

66/100 (antes 55). Suben las fotos reales, las páginas de servicio, la FAQ y la escritura limpia. Restan la página de precio sin cifras, las reseñas no verificables y la poca prueba concreta (obras, personas, garantía). Pesan menos el ejemplo de 20.000 € y la pregunta del 30 %. Desglose interno E-E-A-T (no es de Google): Experiencia 65, Pericia 60, Autoridad 40, Confianza 62. Preparación para citas de IA: 68/100.

## Qué funciona
- Textos sin relleno ni patrones de IA: content_quality.py da filler 0 en las 32 páginas; portada ES calidad 87/100, repetición 13.
- Experiencia propia verificable: recorte de prensa de 1991 (en alemán, con teléfono «Deutsch»).
- Fotos de obras propias en lugar de imágenes ilustrativas.
- Páginas de servicio útiles y concretas: terrenos de Les Marines, Les Rotes y Montgó, prueba del cubo, lista para comparar presupuestos.
- Plazos coherentes en los 4 idiomas: obra en una semana una vez contratada, presupuesto en menos de 2 semanas, llamada en 48 h.
- Más de 1.000 piscinas, 1991 y 10 años coinciden entre páginas (salvo los matices indicados).
- metadata_template.py no detecta metadatos en plantilla (solo un aviso menor de nombre de marca en la descripción de /de/datenschutz/); sin títulos ni descripciones duplicados.

## Hallazgos

### 1. [Medium] El ejemplo de 20.000 € de la portada choca con la página de precio
El bloque «Una inversión en tu casa» muestra «Construir la piscina: 20.000 €». Es un ejemplo elegido por el propietario el 25 de diciembre, con una nota que lo aclara. La página de precio, que es posterior, dice que no se da precio sin ver el sitio, y el asistente de chat tiene prohibido dar cifras. Quien compara presupuestos puede leerlo como tarifa.

- Evidencia: es.ts:260, en.ts:257, de.ts:257, fr.ts:257; services.ts:153 («no damos un precio sin ver antes el sitio»); src/chat/assistant.ts («Nunca des precios, ni aproximados»). Visible en https://flipperpool.com/.
- Qué hacer: Si es un precio real, decir medidas y qué incluye y llevar el mismo dato a la página de precio. Si es solo un ejemplo, decirlo en la etiqueta: «Construir la piscina (ejemplo)».
- Esfuerzo: Low. Comprobación: La etiqueta dice que es un ejemplo, o la cifra coincide con la página de precio.

### 2. [Medium] La pregunta sobre revalorización dice más que el bloque de la portada y que la fuente
El 30 % fue decisión del propietario, y el bloque de la portada lo cuenta bien: es el máximo y «en algunas ciudades de España». La FAQ y llms.txt se saltan ese matiz: afirman «Una vivienda con piscina vale hasta un 30 % más» y lo aplican a una casa de 200.000 €. En el artículo enlazado el 30 % es solo de Palencia y no hay cifra de Alicante ni Valencia.

- Evidencia: https://diariodeavisos.elespanol.com/2026/08/vivienda-encarecer-santa-cruz-piscina/ (leído 30-12-2026); es.ts:257, 264, 289 (igual en en/de/fr 254-286); raw/llms.txt «¿Una piscina revaloriza la vivienda?»; src/components/landing/Value.tsx:4-5.
- Qué hacer: Usar en la FAQ la misma frase del bloque, en los cuatro idiomas. llms.txt cambia solo.
- Esfuerzo: Low. Comprobación: La FAQ y llms.txt dicen «en algunas ciudades de España» y no aplican el 30 % a una casa concreta.

### 3. [Info] El anuncio de 1991 habla de 25 años de garantía y la actual es de 10: ya está decidido
En el recorte se lee «25 Jahre Garantie» y al lado la web dice «Garantía actual: 10 años». El propietario decidió el 24 de diciembre no mencionarlo, y la imagen se dejó como estaba.

- Evidencia: src/assets/periodico.jpeg (imagen mostrada por Archive.tsx): «Nur 970.000 Ptas. + IVA / Kurze Bauzeit / 25 Jahre Garantie»; es.ts:79-85.
- Qué hacer: Sin cambios.
- Esfuerzo: Low. Comprobación: Sin acción.

### 4. [Medium] La garantía cambia de alcance según el idioma y no se explica qué cubre
ES y DE hablan de garantía de obra; las cifras de portada en inglés y francés dicen «estructural», que es más estrecho; la FAQ en esos idiomas dice «construction warranty / garantie de construction». Ninguna página dice qué cubre, qué excluye ni si la reforma tiene garantía.

- Evidencia: en.ts:69 «Years structural warranty»; fr.ts:69 «Ans de garantie structurelle»; es.ts:72 «Años de garantía de obra»; en.ts:81 «Guarantee today» frente a «warranty» en el resto. reforma-piscinas no menciona garantía.
- Qué hacer: Unificar en «10-year construction warranty» / «10 ans de garantie de construction». Añadir un párrafo con cobertura, exclusiones y garantía de reforma (POR CONFIRMAR).
- Esfuerzo: Low. Comprobación: grep -i "structural\|structurelle" en en.ts y fr.ts no da resultados; existe el párrafo de cobertura.

### 5. [Info] Rectificación: «ladrillo a ladrillo» está bien
La primera versión decía que contradice el hormigón gunitado, y no es así: antes de proyectarlo se monta un encofrado de piezas cerámicas. Sin cambios.

### 6. [Medium] Reseñas sin autor ni fecha
Cinco frases entre comillas, «resumidas» (y traducidas), todas firmadas «Reseña en Google». No se pueden comprobar una a una.

- Evidencia: es.ts:236-250 («Reseñas de nuestra ficha de Google, resumidas.»); Testimonials.tsx: cita en cursiva con comillas y un único enlace a la ficha.
- Qué hacer: Dejarlas resumidas, como pidió el propietario, y añadir nombre o iniciales y fecha. Si van traducidas, decirlo.
- Esfuerzo: Low. Comprobación: Cada cita muestra autor y fecha y coincide con la ficha.

### 7. [Medium] Las páginas de servicio explican lo general pero les falta lo que decide la contratación
Unas 440-615 palabras de texto principal. Están bien escritas y sin relleno. Faltan: construcción (quién tramita el permiso y el proyecto técnico, qué incluye y qué no, qué cabe en «la semana», forma de pago, medidas y profundidades habituales); reforma (cuánto dura, cómo se impermeabiliza, garantía); precio (ningún rango ni ejemplo, IVA incluido o no); ninguna enlaza una obra concreta. Las palabras no son un factor de posicionamiento; el problema es la información.

- Evidencia: Recuento de <main>: construccion 548, reforma 501, precio 514, en 514-613, de 439-546, fr 511-616. services.ts: la FAQ de permisos dice «Lo hablamos en la visita»; la página de precio pide que conste «quién se ocupa de los permisos» y no dice si Flipper Pool lo hace.
- Qué hacer: Añadir en services.ts, en los cuatro idiomas, «Qué incluye el presupuesto», «Permisos», «La semana de obra día a día» y «Cuánto dura una reforma», con respuestas del propietario. Rango de precios solo si lo confirma.
- Esfuerzo: Medium. Comprobación: Las 12 páginas responden permisos, inclusiones, plazo por fases y garantía.

### 8. [Medium] La galería son fotos reales pero casi no demuestra experiencia
10 obras con un título descriptivo y dos o tres palabras. Solo una nombra una localidad (Dénia). Ninguna da año, medidas, tipo de obra ni terreno. No hay antes/después, así que la página de reforma se ilustra con una piscina que no se presenta como reforma.

- Evidencia: es.ts gallery.works: «En el jardín», «Líneas modernas», «Casa de campo»…; [...service].astro PHOTOS.renovation = piscina-cascada-muro-piedra.
- Qué hacer: Añadir municipio, año, medidas y obra nueva/reforma a cada foto (con permiso del cliente) y 2-3 antes/después con un párrafo de problema y solución en reforma. Enlazarlas desde las páginas de servicio.
- Esfuerzo: Medium. Comprobación: Cada obra muestra al menos municipio, año y medidas; la página de reforma tiene un antes/después.

### 9. [Medium] No se sabe quién hay detrás de la empresa
Se dice «empresa familiar» y «3 generaciones de constructores», pero no hay nombres, personas, fotos del equipo ni relato de esas generaciones. No hay autor o responsable en las páginas de consejo (prueba del cubo, precio). La razón social solo aparece en legales, datos estructurados y llms.txt.

- Evidencia: es.ts:71 «Generaciones de constructores»; texto visible de https://flipperpool.com/ sin ningún nombre de persona.
- Qué hacer: Añadir un bloque breve «Quiénes somos» con nombres, función, años en el oficio y una foto, si la familia acepta.
- Esfuerzo: Medium. Comprobación: La web nombra al menos a la persona responsable de la visita/obra.

### 10. [Medium] El mantenimiento se vende en portada pero no se explica en ningún sitio
Aparece en meta, cinta, tarjeta de servicio, FAQ, llms.txt y datos estructurados («planes de mantenimiento anual»). No tiene página ni detalle: frecuencia, qué incluye, zona, si atienden piscinas ajenas, precio.

- Evidencia: es.ts:113-116 y 271; src/i18n/service-routes solo tiene construcción, reforma y precio.
- Qué hacer: Si es un servicio que quieren vender, crear /mantenimiento-piscinas/ (4 idiomas) con datos reales; si no, rebajar la promesa.
- Esfuerzo: Medium. Comprobación: Existe la página o el texto de portada dice exactamente qué se ofrece.

### 11. [Low] La portada en ES, DE y FR no dice que la visita es gratis
Es un dato confirmado y un argumento de venta. La portada solo dice «sin compromiso»; las páginas de servicio y precio sí dicen «gratis».

- Evidencia: es.ts FAQ «visitamos el terreno sin compromiso» y contact.subtitle; de.ts «unverbindlich»; en.ts «with no obligation».
- Qué hacer: Decir «gratis y sin compromiso» en contacto y en la FAQ de precio, en los cuatro idiomas.
- Esfuerzo: Low. Comprobación: La palabra gratis/free/kostenlos/gratuite aparece junto a la visita en las cuatro portadas.

### 12. [Low] «35 años» escrito a mano en los cuatro idiomas
Con cuenta por año natural, desde el 1-1-2027 serán 36; contando desde el anuncio (verano de 1991), 35 sigue siendo cierto hasta mediados de 2027. El asistente de chat repite la cifra porque usa process.subtitle. «© año» del pie ya se calcula solo.

- Evidencia: es.ts:47 («Tres décadas y media»), 69, 125; en.ts:44, 66, 122; de.ts:44, 66, 122; fr.ts:44, 66, 122; src/chat/assistant.ts:54 (hereda es.ts:125).
- Qué hacer: Cambiar a «desde 1991» en textos (subtítulos) y calcular la cifra en la estadística: new Date().getFullYear() - 1991.
- Esfuerzo: Low. Comprobación: grep -n "35\|dreieinhalb\|y media\|a half\|et demie" src/i18n/{es,en,de,fr}.ts sin resultados.

### 13. [Low] Traducciones: portadas con calcos; páginas de servicio naturales
Las páginas de servicio en EN, DE y FR se leen bien. Los calcos están en las portadas.

- Evidencia: EN en.ts:42 «The art of building water» -> «The art of shaping water»; en.ts «finishes that age with dignity» -> «finishes that age well». DE de.ts:42 «Die Kunst, Wasser zu bauen» -> «Die Kunst, Wasser zu gestalten»; :45 «Mein Pool beginnt hier» -> «Meinen Pool planen»; :93 «Ein Handwerk, drei Arten, es zu pflegen» -> «Ein Handwerk, drei Leistungen»; :127 «wie Sie Ihren Sommer leben» -> «wie Sie Ihren Sommer verbringen»; :77 «hat sein Kostüm gewechselt» -> «hat ein neues Gewand»; :237 «Was man auf Google sagt» -> «Das sagen Kunden auf Google»; :265 «Was man uns fragt» -> «Was Kunden uns fragen»; :52 «Gunite & Spritzbeton» -> «Spritzbeton (Gunite)». FR fr.ts:42 «L’art de bâtir l’eau» -> «L’art de façonner l’eau»; :45 «Commencer ma piscine» -> «Lancer mon projet de piscine»; :77 «a changé de costume» -> «a fait peau neuve»; :122 «affinée pendant 35 ans» -> «affinée au fil des ans»; :127 «une piscine qui appartienne à votre maison» -> «une piscine qui s’intègre à votre maison»; :93 «trois façons d’en prendre soin» -> «trois services».
- Qué hacer: Aplicar las correcciones y pedir una lectura a un hablante nativo de cada idioma.
- Esfuerzo: Low. Comprobación: Las frases citadas ya no están en src/i18n.

### 14. [Low] Las tarjetas de servicio de la portada no llevan a las páginas de servicio
Quien lee «Obra nueva» o «Reforma» no puede ampliar desde ahí; los enlaces están solo al final de la página. Dejarlas en el pie fue decisión del propietario y Google las encuentra igual, así que es opcional.

- Evidencia: src/components/landing/Services.tsx sin ningún href.
- Qué hacer: Añadir «Ver más» en las tarjetas de obra nueva y reforma, y enlace a la página de precio desde la FAQ de precio.
- Esfuerzo: Low. Comprobación: Las tarjetas enlazan a su página.

## Auditoría anterior (25-12-2026)
- No hay ni una obra propia en la web: Partly fixed
- Reseñas resumidas y sin autor: Partly fixed
- Sin precios orientativos ni preguntas frecuentes: Partly fixed
- «Alrededor de una semana de obra» necesita contexto: Partly fixed
- '35 años de oficio' caduca en 2027: Open

## POR CONFIRMAR
- Precio o rango real de obra y reforma, medidas, qué incluye y si lleva IVA. Si los 20.000 € del ejemplo son también un precio real.
- Qué cubre la garantía de 10 años, qué excluye y si la reforma tiene garantía.
- Quién tramita licencia y proyecto técnico, y quién firma el proyecto.
- Qué entra en la semana de obra y cuánto dura una reforma.
- En qué consiste el mantenimiento, si a finales de enero se decide hacer la página.
- Nombres de las personas y de las tres generaciones.
- Municipio, año y medidas de las obras de la galería.
- Autor y fecha de las reseñas.

## No comprobado
- La ficha de Google (no se han comparado las reseñas).
- El informe original de Fotocasa; solo el artículo enlazado.
- Textos legales: solo revisión de cifras y servicios, no jurídica.
- Respuestas reales del chat y envío de formularios.
- Aspecto visual con navegador (otros especialistas).
- Traducciones revisadas por modelo, no por hablante nativo.
- Textos interiores del simulador en EN/DE/FR (solo títulos y descripciones).

## Títulos y descripciones
Revisadas las 20 páginas no legales. Cambios propuestos en fixes/04-titles-and-descriptions.csv (4 portadas: descripción; 4 simuladores: título). Las 12 de servicio están bien.
