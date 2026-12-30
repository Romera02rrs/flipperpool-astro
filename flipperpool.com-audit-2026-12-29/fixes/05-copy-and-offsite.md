# Textos, medición y fichas

La parte 1 está aplicada en el proyecto desde el 30 de diciembre, a falta de publicarla. Los números de línea son los de antes del cambio, y alguna frase quedó algo distinta. Lo de la parte 2 necesita una respuesta tuya.

## 1. Textos aplicados

### 1.1. La pregunta «¿Una piscina revaloriza la vivienda?»

El bloque «Una inversión en tu casa» lo dice bien: el 30 % es el máximo y solo «en algunas ciudades de España». La pregunta se salta esa parte, y `llms.txt` la copia tal cual. La [fuente](https://diariodeavisos.elespanol.com/2026/08/vivienda-encarecer-santa-cruz-piscina/) no da cifra para Alicante ni Valencia. Basta con usar en la pregunta la misma frase del bloque; `llms.txt` se corrige solo.

**es.ts:289**
> Sí. Según Fotocasa (2026), las viviendas con piscina alcanzan precios hasta un 30 % superiores en algunas ciudades de España.

**en.ts:286**
> Yes. According to Fotocasa (2026), homes with a pool reach prices up to 30% higher in some Spanish cities.

**de.ts:286**
> Ja. Laut Fotocasa (2026) erzielen Immobilien mit Pool in einigen Städten Spaniens bis zu 30 % höhere Preise.

**fr.ts:286**
> Oui. Selon Fotocasa (2026), les logements avec piscine atteignent des prix jusqu’à 30 % plus élevés dans certaines villes d’Espagne.

### 1.2. «Sin prisas»

Choca con la semana de obra. «Ladrillo a ladrillo» se queda como estaba: la primera versión de este informe decía que contradice el hormigón gunitado, y no es así, porque antes de proyectarlo montáis un encofrado de piezas cerámicas.

| Dónde | Antes | Ahora |
|---|---|---|
| es.ts:66 | Hoy seguimos construyendo igual que entonces por Alicante y Valencia: piscina a piscina, sin prisas, con… | Hoy seguimos construyendo por Alicante y Valencia con el mismo cuidado, piscina a piscina, con… |
| en.ts:63 | Today we still build the same way across Alicante and Valencia: pool by pool, without haste, with… | Today we still build across Alicante and Valencia with the same care, pool by pool, with… |
| de.ts:63 | Heute bauen wir noch genauso — in den Provinzen Alicante und Valencia: Pool für Pool, ohne Eile, mit… | Heute bauen wir in den Provinzen Alicante und Valencia mit derselben Sorgfalt, Pool für Pool, mit… |
| fr.ts:63 | Aujourd’hui, nous construisons toujours de la même manière dans les provinces d’Alicante et de Valence : piscine après piscine, sans hâte, avec… | Aujourd’hui, nous construisons dans les provinces d’Alicante et de Valence avec le même soin, piscine après piscine, avec… |

### 1.3. La garantía, igual en todos los idiomas

En español es garantía de obra. En inglés y francés la portada dice «estructural», que cubre menos.

| Dónde | Ahora | Propuesta |
|---|---|---|
| en.ts:69 | Years structural warranty | Years construction warranty |
| en.ts:81 | Guarantee today | Warranty today |
| fr.ts:69 | Ans de garantie structurelle | Ans de garantie de construction |

### 1.4. La visita es gratis, y la portada no lo dice

| Dónde | Ahora | Propuesta |
|---|---|---|
| es.ts:284 | Por eso visitamos el terreno sin compromiso y entregamos… | Por eso visitamos el terreno gratis y sin compromiso, y entregamos… |
| es.ts:318 | te visitamos sin compromiso en | te visitamos gratis y sin compromiso en |
| en.ts:281 | we visit your plot with no obligation and give you | we visit your plot free of charge, with no obligation, and give you |
| en.ts:315 | province, no strings attached. | province, free of charge and with no obligation. |
| de.ts:281 | besichtigen wir Ihr Grundstück unverbindlich und | besichtigen wir Ihr Grundstück kostenlos und unverbindlich und |
| de.ts:315 | wir besuchen Sie unverbindlich in | wir besuchen Sie kostenlos und unverbindlich in |
| fr.ts:281 | nous visitons votre terrain sans engagement et | nous visitons votre terrain gratuitement et sans engagement, et |
| fr.ts:315 | nous vous rendons visite sans engagement dans | nous vous rendons visite gratuitement et sans engagement dans |

### 1.5. El pie promete más zona de la que cubrís

«Comunidad Valenciana» incluye Castellón. La zona confirmada es Alicante y Valencia.

| Dónde | Propuesta |
|---|---|
| es.ts:395-396 | Constructores de piscinas de obra en Alicante y Valencia. / Piscinas de obra en Alicante y Valencia desde 1991 |
| en.ts:392-393 | Concrete pool builders in Alicante and Valencia, Spain. / Concrete pool builders in Alicante and Valencia since 1991 |
| de.ts:392-393 | Schwimmbadbau aus Beton in Alicante und Valencia, Spanien. / Schwimmbadbau in Alicante und Valencia seit 1991 |
| fr.ts:392-393 | Constructeurs de piscines en béton à Alicante et Valence, Espagne. / Piscines en béton à Alicante et Valence depuis 1991 |

### 1.6. «Os atendemos en vuestro idioma», donde hace falta

Las páginas de reforma y precio en inglés, alemán y francés no lo dicen. Añadir al final de la introducción (`src/i18n/services.ts`):

- EN: We look after you in your own language.
- DE: Wir betreuen Sie in Ihrer Sprache.
- FR: Nous vous accompagnons dans votre langue.

### 1.7. «35 años» (sin prisa: es cierto hasta el verano de 2027)

Cambiar «durante 35 años» por «desde 1991» en es.ts:125, en.ts:122, de.ts:122 y fr.ts:122. Así no caduca, y el chat también lo hereda.

## 2. Lo que depende de tu respuesta

### 2.1. Los 20.000 € de la portada

Respondido: son un ejemplo. La etiqueta ya lo dice en los cuatro idiomas («Construir la piscina (ejemplo)»).

### 2.2. Una cifra en la página de precio

Descartado: no quieres precios en la web. La página explica qué incluye el presupuesto, qué va aparte y por qué no hay cifras.

### 2.3. Lo demás que hace falta

- Cuánto dura una reforma y si tiene garantía.
- Mantenimiento, si a finales de enero decidís hacer la página: qué incluye, cada cuánto, en qué pueblos y si lleváis piscinas de otros.
- De 6 a 10 obras: municipio (sin dirección), año, medidas, obra nueva o reforma, y permiso del cliente. Si hay fotos de antes y después, mejor.
- Quién sois: nombres, función y una foto, si queréis.
- De las cinco reseñas que ya salen en la web, el nombre o las iniciales y la fecha.

## 3. Medición: que los contactos se cuenten bien

### Analytics (unos 5 minutos)

En Administrar > Eventos, borrar las reglas que crean estos eventos ([ayuda de Google](https://support.google.com/analytics/answer/10085872)):

- `whatsapp` y `formulario`: saltan con cada página vista. Son las que hoy inflan los contactos.
- `ads_conversion_Env_o_de_formulario_par_1`, `ads_conversion_Contacto_Carga_de_la_p__1` y `pagina_contacto`: esperan direcciones y eventos que esta web no usa. No saltan nunca.

Los datos pasados no se corrigen: los contactos anteriores al cambio no valen.

### Tag Manager (unos 10 minutos, después de publicar el código de `06`)

1. Activador de WhatsApp: cambiar «Click URL contiene whatsapp» por «Click URL coincide con la expresión regular» `wa\.me|whatsapp`.
2. Activador del formulario: cambiar el evento `form_submit` por un [evento personalizado](https://support.google.com/tagmanager/answer/7679219) llamado `contacto_enviado`. La web lo manda solo si el envío ha ido bien, y vale para el formulario, el simulador y el chat (`origen` dice cuál).
3. Opcional: un activador para enlaces que empiecen por `tel:`. Hoy las llamadas no se miden.
4. Vista previa, probar un formulario a medias (no debe saltar nada) y uno completo, y publicar.

### Google Ads

En Objetivos > Conversiones, mirar si `whatsapp` o `formulario` están importados desde Analytics como conversión principal. Si lo están, las campañas llevan tiempo aprendiendo de contactos falsos.

## 4. Cloudflare

- **www:** arreglado por ti el 30 de diciembre y comprobado. Por si hay que repetirlo, la regla es la del [ejemplo oficial](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/): patrón `https://www.*`, destino `https://${1}`, código 301 y «Preserve query string» activado.
- **Search for Agents:** el 31 de diciembre, volver a mirar `https://flipperpool.com/.well-known/search?q=reforma+de+piscinas`. Si no sale `/reforma-piscinas/`, forzar la actualización. Excluir también las páginas legales, que hoy salen primero para «mantenimiento de piscinas».

## 5. Fichas: mismo nombre, mismo teléfono

Datos correctos: **Flipper Pool · +34 661 260 491 · https://flipperpool.com/ · Dénia, trabaja en Alicante y Valencia · sin calle**.

| Ficha | Qué está mal | Cómo se vio |
|---|---|---|
| [Google](https://maps.app.goo.gl/xeCfpgNC7hsDHwUD7) | El punto cae en el Atlántico, al oeste de Marruecos. Puede ser que la zona de servicio sea toda España: dejar solo municipios de Alicante y Valencia, con la dirección oculta | Coordenadas del enlace |
| [Facebook](https://www.facebook.com/piscinasflipperpool/) | Se llama «Flipper Pool Piscinas» y da el 673 45 98 21, si no lo has cambiado ya | Página abierta; el teléfono, en el buscador |
| [Piscinas.com](https://www.piscinas.com/empresas/flipperpool) | Se llama «Flipperpool» y da la calle Hermita 41 | Buscador; desde aquí no abre |
| [QDQ](https://www.qdq.com/flipper-pool-piscinas-366492) | Teléfono y web bien. Enseña la calle («espigol 14 14») y un botón «Cómo llegar» | Página abierta |
| [todosbiz](https://www.todosbiz.es/flipper-pool-piscinas-swimming-pools-661-26-04-91) | Calle Sertori 22 | Buscador; no deja abrirla desde aquí |
| [comerciosyservicios.com](https://www.comerciosyservicios.com/alicante/alicante/-/flipper_pool_fabricantes_de_piscinas_en_altea_construir_piscina_de_obra_en_denia_presupuesto_construir_piscina_en_campello_precio_construir_piscina_en_denia_piscinas_de_hormigon_proyectado_en_campello_poner_piscina_de_hormigon_en_campello_construcciones_de_piscinas_de_obra_en_altea_ofertas_piscina_de_hormigon_en_gandia_precio_piscinas_de_obra_en_denia_fabricantes_de_piscinas/110002/9/profesional) | Al menos dos páginas con vuestro nombre y el teléfono y la dirección de otra empresa, en Móstoles (690 070 245). Pedir que las quiten | Página abierta |

Las de thinkSPAIN y Angloinfo ya no existen (dan error 404). El buscador aún las recuerda con datos viejos, pero ahí no hay nada que tocar.

El cambio del 673 45 98 21 en Facebook lo tienes pendiente.

### Descripción lista para pegar

**Español**
> Empresa familiar de Dénia que construye, reforma y mantiene piscinas de obra de hormigón gunitado en las provincias de Alicante y Valencia desde 1991. Más de 1.000 piscinas construidas y 10 años de garantía de obra. Visitamos tu terreno gratis y te damos un presupuesto cerrado: el precio acordado es el que pagas. Atendemos en el idioma de cada cliente.

**Inglés (para webs de extranjeros, como thinkSPAIN o Angloinfo, si os dais de alta)**
> Family business from Dénia, building, renovating and maintaining gunite concrete swimming pools across the provinces of Alicante and Valencia since 1991. More than 1,000 pools built, with a 10-year construction warranty. We visit your plot free of charge and give you a fixed quote: the price agreed is the price you pay. We look after you in your own language.

### Pedir reseñas

Al entregar cada obra, a todos los clientes y sin regalos a cambio:

> Hola, (nombre). Gracias por confiar en Flipper Pool. Si quieres contar tu experiencia, buena o mala, este es el enlace: (enlace «Pedir reseñas» de la ficha de Google).
