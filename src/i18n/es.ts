import type { PhotoId } from '../photos';

export const es = {
  lang: 'es',
  ogLocale: 'es_ES',
  meta: {
    title: 'Piscinas de obra en Dénia y Alicante | Flipper Pool',
    description:
      'Piscinas de obra de hormigón gunitado en Alicante y Valencia. Empresa familiar de Dénia desde 1991: obra nueva, reforma y mantenimiento. Visita gratis.',
  },
  nav: {
    badge: 'desde 1991',
    links: [
      //{ href: '#legado', label: 'Legado' },
      { href: '#servicios', label: 'Servicios' },
      //{ href: '#proceso', label: 'Proceso' },
      { href: '#obras', label: 'Galería' },
      { href: '/simulador/', label: 'Simulador' },
      //{ href: '#contacto', label: 'Contacto' },
    ],
    cta: 'Presupuesto',
    ctaMobile: 'Pedir presupuesto',
    menuAria: 'Menú',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    langAria: 'Seleccionar idioma',
    sectionsAria: 'Secciones de la página',
    // Línea de puntos lateral: el id de cada sección, en el orden de la página
    sections: {
      inicio: 'Inicio',
      legado: 'Legado',
      hemeroteca: 'Hemeroteca',
      servicios: 'Servicios',
      proceso: 'Proceso',
      simulador: 'Simulador',
      obras: 'Galería',
      resenas: 'Reseñas',
      valor: 'Inversión',
      contacto: 'Pedir presupuesto',
      preguntas: 'Preguntas frecuentes',
    },
  },
  hero: {
    kicker: 'Piscinas de obra en Dénia, Alicante y Valencia · Desde 1991',
    title1: 'El arte de',
    title2: 'construir agua',
    subtitle:
      'Tres décadas y media construyendo piscinas de hormigón proyectado a medida entre Dénia, Alicante y Valencia. Cada proyecto, una pieza única pensada para durar generaciones.',
    ctaPrimary: 'Empezar mi piscina',
    ctaSecondary: 'Ver galería',
    scrollAria: 'Bajar al contenido',
    sealText: 'Flipper Pool · piscinas de obra · desde 1991 ·',
  },
  marquee: [
    'Piscinas de obra',
    'Gunitado y hormigón proyectado',
    'Diseño a medida',
    'Reforma y rehabilitación',
    'Gresite artesanal',
    'Desbordantes e infinity',
    'Mantenimiento integral',
  ],
  legacy: {
    tag: 'Nuestro legado',
    headingBefore: 'Tres décadas dando forma al agua, ',
    headingEm: 'ladrillo a ladrillo',
    p1: 'Flipper Pool nació en Dénia en 1991 como una pequeña empresa familiar de obra. Hoy seguimos construyendo por Alicante y Valencia con el mismo cuidado, piscina a piscina, con estructura de hormigón gunitado y acabados que envejecen con dignidad.',
    p2: 'No fabricamos en serie ni instalamos prefabricados. Diseñamos cada vaso a medida del terreno, de la luz y de la vida que va a rodearlo. Por eso nuestras piscinas no pasan de moda: pertenecen al lugar.',
    stats: [
      { value: 35, suffix: '', label: 'Años de oficio' },
      { value: 1000, suffix: '+', label: 'Piscinas construidas' },
      { value: 3, suffix: '', label: 'Generaciones de constructores' },
      { value: 10, suffix: '', label: 'Años de garantía de obra' },
    ],
  },
  archive: {
    tag: 'De la hemeroteca',
    headingBefore: '1991: el verano en que ',
    headingEm: 'todo empezó',
    p1: 'Este recorte apareció entre las páginas de anuncios de barcos y veleros del periódico local. Una piscina de obra de 5 × 10 metros costaba 970.000 pesetas. Hoy, cientos de aquellas piscinas siguen en uso por la Costa Blanca: son nuestra mejor carta de presentación.',
    p2: 'El delfín del logotipo ha cambiado de traje, las pesetas se convirtieron en euros, pero la promesa sigue intacta: piscinas construidas para durar más que nosotros.',
    facts: [
      { label: 'Publicado en', value: 'Prensa local · Dénia' },
      { label: 'Piscina 5 × 10 m', value: '970.000 Ptas.' },
      { label: 'Garantía actual', value: '10 años' },
    ],
    caption: 'Nuestro primer anuncio',
    date: 'Verano de 1991',
    stampLine1: 'Documento',
    stampLine2: 'original',
    watermark: 'Hemeroteca',
    imgAlt: 'Anuncio original de Flipper Pool, constructores de piscinas en Dénia, publicado en la prensa local en 1991',
  },
  services: {
    tag: 'Lo que hacemos',
    headingBefore: 'Un oficio, ',
    headingEm: 'tres maneras',
    headingAfter: ' de cuidarlo',
    serviceLabel: 'Servicio',
    items: [
      {
        title: 'Obra nueva a medida',
        description:
          'Piscinas de hormigón gunitado diseñadas desde cero en Alicante y Valencia: estudio del terreno, proyecto técnico, excavación, estructura y acabados. La piscina que imaginas, construida para siempre.',
        tags: ['Gunitado', 'Desbordante', 'Skimmer'],
      },
      {
        title: 'Reforma y rehabilitación',
        description:
          'Devolvemos la vida a piscinas con años de historia: impermeabilización, cambio de gresite, coronaciones de piedra y escaleras de obra.',
        tags: ['Gresite', 'Impermeabilización', 'Coronación'],
      },
      {
        title: 'Mantenimiento integral',
        description:
          'Cuidamos lo que construimos. Planes de mantenimiento anual, puesta a punto de temporada, tratamiento del agua y reparaciones con la garantía de quien conoce cada rincón de tu piscina.',
        tags: ['Temporada', 'Tratamiento', 'Reparación'],
      },
    ],
  },
  process: {
    tag: 'El proceso',
    headingBefore: 'De la primera visita al ',
    headingEm: 'primer baño',
    subtitle:
      'Un método pulido desde 1991. Una vez contratada, hacemos la obra en alrededor de una semana, con comunicación constante y un único interlocutor.',
    steps: [
      {
        title: 'Escucha y diseño',
        description:
          'Visitamos tu terreno en cualquier punto de Alicante o Valencia, escuchamos cómo vives el verano y dibujamos una piscina que pertenezca a tu casa. Planos, render y presupuesto cerrado, sin sorpresas.',
      },
      {
        title: 'Excavación y estructura',
        description:
          'Replanteo, movimiento de tierras y ferrallado del vaso. La geometría exacta que hará que todo lo demás encaje durante décadas.',
      },
      {
        title: 'Gunitado',
        description:
          'Proyectamos hormigón a alta presión sobre la armadura: un vaso monolítico, sin juntas, prácticamente indestructible. Nuestra firma desde 1991.',
      },
      {
        title: 'Revestimiento y coronación',
        description:
          'Gresite colocado a mano, coronación de piedra natural o de imitación, y remates de albañilería fina. El momento en que la obra se convierte en piscina.',
      },
      {
        title: 'Agua y puesta en marcha',
        description:
          'Instalación de depuración, iluminación y domótica si la deseas. Con la piscina llena, equilibramos el agua y te entregamos las llaves de tu verano.',
      },
    ],
  },
  simulator: {
    tag: 'Simulador',
    headingBefore: 'Mira cómo quedaría ',
    headingEm: 'en tu jardín',
    body:
      'Haz una foto de tu jardín, elige la piscina que te gusta y colócala en su sitio. Es gratis, muy fácil y no hace falta registrarse. Si te convence, nos la mandas y te preparamos un presupuesto.',
    cta: 'Probar el simulador',
    before: 'Tu foto',
    after: 'Con tu piscina',
  },
  gallery: {
    tag: 'Nuestras obras',
    headingBefore: 'Algunas de ',
    headingEm: 'nuestras piscinas',
    subtitle: 'Desbordantes, con spa, con playa, con mosaico… Cada una hecha a medida para su casa y su terreno.',
    works: [
      {
        photo: 'piscina-vistas-denia' as PhotoId,
        title: 'Vistas a Dénia',
        detail: 'Focos, playa y escalera de obra',
        alt: 'Piscina de obra iluminada con focos al anochecer, con playa y escalera, y vistas al castillo y al puerto de Dénia',
      },
      {
        photo: 'piscina-con-spa' as PhotoId,
        title: 'Piscina con spa',
        detail: 'Gresite y piedra natural',
        alt: 'Piscina de gresite azul con spa circular y suelo de piedra natural, vista desde arriba',
      },
      {
        photo: 'piscina-jardin-cesped' as PhotoId,
        title: 'En el jardín',
        detail: 'Playa y borde de piedra clara',
        alt: 'Piscina rectangular con playa y borde de piedra clara en un jardín con césped',
      },
      {
        photo: 'piscina-borde-infinito-mar' as PhotoId,
        title: 'Borde infinito',
        detail: 'Terraza de barro y vistas al mar',
        alt: 'Piscina de borde infinito con terraza de barro y vistas al mar',
      },
      {
        photo: 'piscina-cascada-muro-piedra' as PhotoId,
        title: 'Muro con cascadas',
        detail: 'Piedra natural y dos profundidades',
        alt: 'Piscina con dos caños de agua que caen desde un muro de piedra natural',
      },
      {
        photo: 'piscina-moderna-playa' as PhotoId,
        title: 'Líneas modernas',
        detail: 'Playa, escalera y suelo gris',
        alt: 'Piscina moderna alargada con playa, escalera de obra y suelo gris',
      },
      {
        photo: 'piscina-palmeras-mosaico' as PhotoId,
        title: 'Entre palmeras',
        detail: 'Desbordante con dibujo en el fondo',
        alt: 'Piscina desbordante de gresite azul con un dibujo en el fondo, rodeada de palmeras',
      },
      {
        photo: 'piscina-desbordante-olivo' as PhotoId,
        title: 'Desbordante',
        detail: 'Escalera curva y piedra clara',
        alt: 'Piscina desbordante con escalera curva y borde de piedra clara junto a un olivo',
      },
      {
        photo: 'piscina-gresite-tortuga' as PhotoId,
        title: 'La tortuga',
        detail: 'Mosaico a medida y barro cocido',
        alt: 'Piscina de gresite verde con una tortuga de mosaico en el fondo y suelo de barro cocido',
      },
      {
        photo: 'piscina-casa-de-campo' as PhotoId,
        title: 'Casa de campo',
        detail: 'Repisa ancha y vaso elevado',
        alt: 'Piscina elevada con repisa ancha delante de una casa de campo blanca',
      },
    ],
    ctaTitle: 'La tuya puede ser la siguiente',
    ctaLabel: 'Cuéntanos tu idea',
    openAria: 'Ampliar imagen de',
    dialogAria: 'Imagen ampliada:',
    closeAria: 'Cerrar galería',
    prevAria: 'Imagen anterior',
    nextAria: 'Imagen siguiente',
  },
  testimonials: {
    tag: 'Lo que dicen en Google',
    dotAria: 'Ver reseña',
    source: 'Reseña en Google',
    note: 'Reseñas de nuestra ficha de Google, resumidas.',
    linkLabel: 'Leerlas completas en Google',
    items: [
      'Nos construyeron la piscina en apenas una semana. Puntualidad, precio, calidad y saber hacer. Sin dudarlo, los volvería a llamar.',
      'La mejor empresa del sector: rápidos, profesionales, un servicio excelente y a un precio razonable.',
      'Muy serios: lo que prometieron, lo han cumplido. Precio, plazos… Hemos quedado encantados.',
      'Contraté la construcción de una piscina de 8\u00a0×\u00a04. Excelentes profesionales, calidad, rapidez y buen precio.',
      'Superaron todas nuestras expectativas. Calidad-precio imbatible y muy buena atención al cliente.',
    ],
  },
  value: {
    tag: 'Una inversión en tu casa',
    headingBefore: 'Lo que cuesta la piscina, ',
    headingEm: 'tu casa puede devolvértelo',
    body: 'Una piscina se disfruta cada verano y, además, aumenta el valor de tu vivienda. Según Fotocasa (2026), las viviendas con piscina alcanzan precios hasta un 30\u00a0% superiores en algunas ciudades de España.',
    figures: [
      { label: 'Tu casa sin piscina', value: '200.000 €' },
      { label: 'Construir la piscina (ejemplo)', value: '20.000 €' },
      { label: 'Con piscina, hasta', value: '260.000 €' },
      { label: 'Valor añadido, hasta', value: '+60.000 €' },
    ],
    note: 'Ejemplo orientativo. No es una tasación ni un presupuesto. El 30\u00a0% es el máximo registrado por Fotocasa. La revalorización depende de la vivienda, la ubicación y el mercado.',
  },
  faq: {
    tag: 'Preguntas frecuentes',
    headingBefore: 'Lo que nos preguntan ',
    headingEm: 'antes de empezar',
    items: [
      {
        question: '¿Qué hace Flipper Pool y dónde trabaja?',
        answer:
          'Flipper Pool construye, reforma y mantiene piscinas de obra de hormigón gunitado en las provincias de Alicante y Valencia. Es una empresa familiar de Dénia, fundada en 1991, con más de mil piscinas construidas.',
      },
      {
        question: '¿Cuánto se tarda en construir una piscina?',
        answer:
          'Una vez contratada, hacemos la obra en alrededor de una semana. Antes visitamos el terreno y preparamos la propuesta de diseño y el presupuesto cerrado, en menos de dos semanas.',
      },
      {
        question: '¿Cuánto cuesta una piscina de obra?',
        answer:
          'Depende de las medidas, el terreno y los acabados. Por eso visitamos el terreno gratis y sin compromiso, y entregamos un presupuesto cerrado, sin sorpresas.',
      },
      {
        question: '¿Qué incluye el presupuesto?',
        answer:
          'El vaso de hormigón gunitado con su armadura, el circuito de agua, el revestimiento, la escalera de obra, la depuración y el cuadro eléctrico. La excavación, el permiso, las acometidas y el llenado van aparte, salvo que los incluyamos por escrito.',
      },
      {
        question: '¿Hace falta permiso para hacer una piscina?',
        answer:
          'Sí, el del ayuntamiento. Lo pide el propietario, salvo que acordemos otra cosa. Las distancias a los lindes y el resto de requisitos cambian según el municipio, así que lo vemos en la visita, antes de cerrar el diseño.',
      },
      {
        question: '¿Una piscina revaloriza la vivienda?',
        answer:
          'Sí. Según Fotocasa (2026), las viviendas con piscina alcanzan precios hasta un 30\u00a0% superiores en algunas ciudades de España.',
      },
      {
        question: '¿Qué garantía tienen las piscinas?',
        answer:
          'Las piscinas que construye Flipper Pool tienen 10 años de garantía de obra. La fontanería y la electricidad tienen su propia garantía, que va escrita en el presupuesto.',
      },
      {
        question: '¿Qué incluye la reforma de una piscina?',
        answer:
          'Impermeabilización, cambio de gresite, coronaciones de piedra y escaleras de obra, según lo que necesite cada piscina.',
      },
      {
        question: '¿Tenéis oficina o exposición para visitar?',
        answer:
          'No tenemos local de atención al público: vamos nosotros a tu terreno.',
      },
      {
        question: '¿En qué idiomas atendéis?',
        answer:
          'Nos adaptamos al idioma de cada cliente. Escríbenos en el tuyo.',
      },
    ],
  },
  contact: {
    tag: 'Hablemos',
    headingBefore: 'Tu verano empieza con ',
    headingEm: 'una llamada',
    subtitle:
      'Cuéntanos qué piscina imaginas y te visitamos gratis y sin compromiso en las provincias de Alicante y Valencia. Estudio del terreno, propuesta de diseño y presupuesto cerrado en menos de dos semanas.',
    info: {
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo',
    },
    form: {
      heading: 'Pide tu presupuesto',
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      phone: 'Teléfono',
      phonePlaceholder: '600 000 000',
      email: 'Correo electrónico',
      emailPlaceholder: 'tucorreo@ejemplo.es',
      province: 'Provincia',
      provincePlaceholder: 'Selecciona una provincia',
      provinceAlicante: 'Alicante',
      provinceValencia: 'Valencia',
      municipality: 'Municipio',
      municipalityPlaceholder: 'Ej. Dénia, Jávea, Gandía…',
      message: '¿Qué piscina imaginas?',
      messagePlaceholder: 'Obra nueva, reforma, dimensiones aproximadas, tipo de terreno…',
      optional: 'opcional',
      photos: 'Fotos del terreno',
      photosHint: 'Hasta {max} fotos JPG, PNG o WebP, de {size} MB como máximo cada una.',
      photosAdd: 'Añadir fotos',
      photosPreparing: 'Preparando…',
      photosRemove: 'Quitar la foto {n}',
      photosTooMany: 'Puedes enviar {max} fotos como máximo. Las demás no se han añadido.',
      photosTooBig: '«{name}» pesa más de {size} MB.',
      photosUnreadable: 'No hemos podido abrir «{name}». Prueba con una foto JPG, PNG o WebP.',
      source: '¿Cómo nos has conocido?',
      sourcePlaceholder: 'Selecciona una opción',
      sources: {
        recomendacion: 'Por recomendación',
        google: 'Buscando en Google',
        ia: 'ChatGPT u otra IA',
        instagram: 'Instagram',
        anuncio: 'Un anuncio',
        cliente: 'Ya soy cliente',
        otro: 'Otro',
      },
      privacyBefore: 'He leído y acepto la',
      privacyLink: 'política de privacidad',
      privacyAfter: '',
      privacyNote: 'Usaremos tus datos solo para responderte, preparar el presupuesto y saber cómo nos conocen los clientes.',
      privacyError: 'Debes aceptar la política de privacidad.',
      submit: 'Enviar solicitud',
      sending: 'Enviando…',
      genericError: 'No se pudo enviar el mensaje. Inténtalo de nuevo.',
      successTitle: 'Mensaje recibido',
      successBody:
        'Gracias por confiar en Flipper Pool. Te llamaremos en menos de 48 horas para concertar la visita.',
    },
  },
  chat: {
    open: 'Abrir chat',
    launcher: '¿Tienes dudas?',
    title: 'Asistente de Flipper Pool',
    subtitle: 'IA · responde al momento',
    close: 'Cerrar chat',
    greeting: '¡Hola! Soy el asistente virtual de Flipper Pool. Pregúntame lo que quieras sobre nuestras piscinas o, si ya tienes una idea, cuéntamela y preparamos tu presupuesto.',
    suggestions: ['Quiero un presupuesto', '¿Cuánto se tarda?', '¿Qué garantía tienen?'],
    placeholder: 'Escribe tu mensaje…',
    send: 'Enviar',
    typing: 'Escribiendo…',
    you: 'Tú',
    sensitive: 'No compartas datos sensibles.',
    legalLink: 'Aviso legal del chat',
    leadSent: 'Solicitud enviada. Nos pondremos en contacto contigo en menos de 48 horas.',
    remaining: 'Mensajes restantes:',
    limitConversation: 'Has llegado al límite de mensajes de este chat. Seguimos por teléfono o WhatsApp.',
    limitDaily: 'El chat ha llegado a su límite por hoy. Seguimos por teléfono o WhatsApp.',
    error: 'No he podido responder. Inténtalo de nuevo o llámanos.',
    call: 'Llamar',
  },
  footer: {
    tagline:
      'Constructores de piscinas de obra en Alicante y Valencia. El mismo oficio, la misma familia, desde 1991.',
    copyright: 'Flipper Pool · Piscinas de obra en Alicante y Valencia desde 1991',
    cookieSettings: 'Configurar cookies',
    madeWith: 'Hecho con oficio, hormigón y agua clara',
  },
};

export type Dictionary = typeof es;
