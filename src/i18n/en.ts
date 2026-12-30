import type { Dictionary } from './es';

export const en: Dictionary = {
  lang: 'en',
  ogLocale: 'en_GB',
  meta: {
    title: 'Pool Builders in Dénia & Costa Blanca | Flipper Pool',
    description:
      'Gunite concrete pools in Alicante and Valencia, by a family firm from Dénia since 1991. New builds, renovation and maintenance. Free visit, in English.',
  },
  nav: {
    badge: 'since 1991',
    links: [
      { href: '#servicios', label: 'Services' },
      { href: '#obras', label: 'Gallery' },
      { href: '/en/pool-simulator/', label: 'Simulator' },
    ],
    cta: 'Get a quote',
    ctaMobile: 'Request a quote',
    menuAria: 'Menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langAria: 'Select language',
    sectionsAria: 'Page sections',
    // Línea de puntos lateral: el id de cada sección, en el orden de la página
    sections: {
      inicio: 'Home',
      legado: 'Legacy',
      hemeroteca: 'Archive',
      servicios: 'Services',
      proceso: 'Process',
      simulador: 'Simulator',
      obras: 'Gallery',
      resenas: 'Reviews',
      valor: 'Investment',
      contacto: 'Request a quote',
      preguntas: 'Frequently asked questions',
    },
  },
  hero: {
    kicker: 'Concrete pools in Dénia, Alicante and Valencia · Since 1991',
    title1: 'The art of',
    title2: 'building water',
    subtitle:
      'Three and a half decades building custom sprayed-concrete swimming pools between Dénia, Alicante and Valencia. Every project a one-off piece, made to last for generations.',
    ctaPrimary: 'Start my pool',
    ctaSecondary: 'View gallery',
    scrollAria: 'Scroll down to content',
    sealText: 'Flipper Pool · concrete pool builders · since 1991 ·',
  },
  marquee: [
    'Concrete pools',
    'Gunite & sprayed concrete',
    'Custom design',
    'Renovation & refurbishment',
    'Handcrafted glass mosaic',
    'Infinity & overflow pools',
    'Full maintenance',
  ],
  legacy: {
    tag: 'Our legacy',
    headingBefore: 'Three decades shaping water, ',
    headingEm: 'brick by brick',
    p1: 'Flipper Pool was born in Dénia in 1991 as a small family building company. Today we still build across Alicante and Valencia with the same care, pool by pool, with a gunite concrete shell and finishes that age with dignity.',
    p2: 'We don’t mass-produce or install prefabricated shells. We design every pool around the plot, the light and the life that will surround it. That’s why our pools never go out of fashion: they belong to the place.',
    stats: [
      { value: 35, suffix: '', label: 'Years of craft' },
      { value: 1000, suffix: '+', label: 'Pools built' },
      { value: 3, suffix: '', label: 'Generations of builders' },
      { value: 10, suffix: '', label: 'Years construction warranty' },
    ],
  },
  archive: {
    tag: 'From the archives',
    headingBefore: '1991: the summer when ',
    headingEm: 'it all began',
    p1: 'This clipping appeared among the boat and sailing ads of the local newspaper. A 5 × 10 metre concrete pool cost 970,000 pesetas. Today, hundreds of those pools are still in use along the Costa Blanca: they are our best calling card.',
    p2: 'The dolphin in the logo has changed its outfit and pesetas became euros, but the promise remains intact: pools built to outlast us.',
    facts: [
      { label: 'Published in', value: 'Local press · Dénia' },
      { label: '5 × 10 m pool', value: '970,000 Ptas.' },
      { label: 'Warranty today', value: '10 years' },
    ],
    caption: 'Our first advertisement',
    date: 'Summer 1991',
    stampLine1: 'Original',
    stampLine2: 'document',
    watermark: 'Archives',
    imgAlt: 'Original 1991 newspaper advertisement of Flipper Pool, swimming pool builders in Dénia, Spain',
  },
  services: {
    tag: 'What we do',
    headingBefore: 'One craft, ',
    headingEm: 'three ways',
    headingAfter: ' of caring for it',
    serviceLabel: 'Service',
    items: [
      {
        title: 'Custom new builds',
        description:
          'Gunite concrete pools designed from scratch in Alicante and Valencia: ground survey, technical project, excavation, structure and finishes. The pool you imagine, built to last forever.',
        tags: ['Gunite', 'Infinity edge', 'Skimmer'],
      },
      {
        title: 'Renovation & refurbishment',
        description:
          'We bring pools with years of history back to life: waterproofing, new glass mosaic tiling, stone copings and masonry steps.',
        tags: ['Glass mosaic', 'Waterproofing', 'Coping'],
      },
      {
        title: 'Full maintenance',
        description:
          'We look after what we build. Annual maintenance plans, seasonal start-ups, water treatment and repairs, backed by the people who know every corner of your pool.',
        tags: ['Seasonal', 'Water treatment', 'Repairs'],
      },
    ],
  },
  process: {
    tag: 'The process',
    headingBefore: 'From the first visit to the ',
    headingEm: 'first swim',
    subtitle:
      'A method refined since 1991. Once you hire us, we complete the works in around one week, with constant communication and a single point of contact — in your language.',
    steps: [
      {
        title: 'Listening & design',
        description:
          'We visit your plot anywhere in Alicante or Valencia province, listen to how you live your summers and draw a pool that belongs to your home. Plans, render and a fixed quote, no surprises.',
      },
      {
        title: 'Excavation & structure',
        description:
          'Setting out, earthworks and steel reinforcement of the shell. The exact geometry that will make everything else fit for decades.',
      },
      {
        title: 'Gunite',
        description:
          'We spray concrete at high pressure onto the reinforcement: a monolithic shell, no joints, virtually indestructible. Our signature since 1991.',
      },
      {
        title: 'Tiling & coping',
        description:
          'Hand-laid glass mosaic, copings in natural or reconstituted stone, and fine masonry detailing. The moment the building site becomes a swimming pool.',
      },
      {
        title: 'Water & handover',
        description:
          'Filtration, lighting and home automation if you wish. Once the pool is full, we balance the water and hand you the keys to your summer.',
      },
    ],
  },
  simulator: {
    tag: 'Simulator',
    headingBefore: 'See how it would look ',
    headingEm: 'in your garden',
    body:
      'Take a photo of your garden, choose the pool you like and put it in its place. It is free, very easy and there is no sign-up. If you like the result, send it to us and we will prepare a quote.',
    cta: 'Try the simulator',
    before: 'Your photo',
    after: 'With your pool',
  },
  gallery: {
    tag: 'Our work',
    headingBefore: 'Some of ',
    headingEm: 'our pools',
    subtitle: 'Infinity edge, spa, shallow shelf, mosaic… Each one made to measure for its home and its plot.',
    works: [
      {
        photo: 'piscina-vistas-denia',
        title: 'Views over Dénia',
        detail: 'Pool lights, shallow shelf and steps',
        alt: 'Concrete pool lit by underwater lights at dusk, with a shallow shelf and steps, overlooking Dénia castle and harbour',
      },
      {
        photo: 'piscina-con-spa',
        title: 'Pool with spa',
        detail: 'Glass mosaic and natural stone',
        alt: 'Blue mosaic pool with a round spa and natural stone paving, seen from above',
      },
      {
        photo: 'piscina-jardin-cesped',
        title: 'In the garden',
        detail: 'Shallow shelf and pale coping',
        alt: 'Rectangular pool with a shallow shelf and pale stone coping in a garden with a lawn',
      },
      {
        photo: 'piscina-borde-infinito-mar',
        title: 'Infinity edge',
        detail: 'Clay terrace and sea views',
        alt: 'Infinity pool with a clay tile terrace and sea views',
      },
      {
        photo: 'piscina-cascada-muro-piedra',
        title: 'Wall with waterfalls',
        detail: 'Natural stone and two depths',
        alt: 'Pool with two water spouts falling from a natural stone wall',
      },
      {
        photo: 'piscina-moderna-playa',
        title: 'Modern lines',
        detail: 'Shallow shelf, steps and grey paving',
        alt: 'Long modern pool with a shallow shelf, built-in steps and grey paving',
      },
      {
        photo: 'piscina-palmeras-mosaico',
        title: 'Among palm trees',
        detail: 'Overflow pool with floor design',
        alt: 'Blue mosaic overflow pool with a design on the floor, surrounded by palm trees',
      },
      {
        photo: 'piscina-desbordante-olivo',
        title: 'Overflow edge',
        detail: 'Curved steps and pale stone',
        alt: 'Overflow pool with curved steps and pale stone coping beside an olive tree',
      },
      {
        photo: 'piscina-gresite-tortuga',
        title: 'The turtle',
        detail: 'Custom mosaic and terracotta',
        alt: 'Green mosaic pool with a turtle design on the floor and terracotta paving',
      },
      {
        photo: 'piscina-casa-de-campo',
        title: 'Country house',
        detail: 'Wide ledge and raised shell',
        alt: 'Raised pool with a wide ledge in front of a white country house',
      },
    ],
    ctaTitle: 'Yours could be next',
    ctaLabel: 'Tell us your idea',
    openAria: 'Enlarge image of',
    dialogAria: 'Enlarged image:',
    closeAria: 'Close gallery',
    prevAria: 'Previous image',
    nextAria: 'Next image',
  },
  testimonials: {
    tag: 'What people say on Google',
    dotAria: 'Show review',
    source: 'Google review',
    note: 'Reviews from our Google profile, summarised and translated.',
    linkLabel: 'Read them in full on Google',
    items: [
      'They built our pool in barely a week. Punctuality, price, quality and know-how. I would call them again without hesitation.',
      'The best company in the sector: fast, professional, excellent service at a reasonable price.',
      'Very reliable: they delivered what they promised. Price, deadlines… We are delighted.',
      'I hired them to build an 8\u00a0×\u00a04 pool. Excellent professionals, quality, speed and a good price.',
      'They exceeded all our expectations. Unbeatable value for money and very good customer service.',
    ],
  },
  value: {
    tag: 'An investment in your home',
    headingBefore: 'What the pool costs, ',
    headingEm: 'your home can give back',
    body: 'You enjoy a pool every summer, and it also increases the value of your home. According to Fotocasa (2026), homes with a pool reach prices up to 30% higher in some Spanish cities.',
    figures: [
      { label: 'Your house without a pool', value: '€200,000' },
      { label: 'Building the pool (example)', value: '€20,000' },
      { label: 'With a pool, up to', value: '€260,000' },
      { label: 'Added value, up to', value: '+€60,000' },
    ],
    note: 'Illustrative example. Not a valuation or a quote. The 30% is the highest figure recorded by Fotocasa. The increase in value depends on the home, the location and the market.',
  },
  faq: {
    tag: 'Frequently asked questions',
    headingBefore: 'What people ask us ',
    headingEm: 'before we start',
    items: [
      {
        question: 'What does Flipper Pool do, and where?',
        answer:
          'Flipper Pool builds, renovates and maintains gunite concrete swimming pools in the provinces of Alicante and Valencia, Spain. It is a family business from Dénia, founded in 1991, with more than a thousand pools built.',
      },
      {
        question: 'How long does it take to build a pool?',
        answer:
          'Once you hire us, we complete the works in around one week. Before that, we visit your plot and prepare the design proposal and fixed quote within two weeks.',
      },
      {
        question: 'How much does a concrete pool cost?',
        answer:
          'It depends on the size, the plot and the finishes. That is why we visit your plot free of charge, with no obligation, and give you a fixed quote, with no surprises.',
      },
      {
        question: 'What does the quote include?',
        answer:
          'The gunite concrete shell with its steel reinforcement, the water circuit, the mosaic finish, built-in steps, filtration and the electrical panel. Excavation, the permit, the water and power supply and filling the pool are separate, unless we include them in writing.',
      },
      {
        question: 'Do I need a permit to build a pool?',
        answer:
          'Yes, from the town hall. The owner applies for it, unless we agree otherwise. The distance to the plot boundaries and the other requirements vary from town to town, so we go over them during the visit, before the design is settled.',
      },
      {
        question: 'Does a pool add value to a home?',
        answer:
          'Yes. According to the Spanish property portal Fotocasa (2026), homes with a pool reach prices up to 30% higher in some Spanish cities.',
      },
      {
        question: 'What warranty do the pools have?',
        answer:
          'Pools built by Flipper Pool come with a 10-year construction warranty. Plumbing and electrics have their own warranty, set out in the quote.',
      },
      {
        question: 'What does a pool renovation include?',
        answer:
          'Waterproofing, new glass mosaic tiling, stone copings and masonry steps, depending on what each pool needs.',
      },
      {
        question: 'Do you have an office or showroom to visit?',
        answer:
          'We have no premises open to the public: we come to your plot.',
      },
      {
        question: 'Which languages do you speak?',
        answer:
          'We adapt to each client’s language. Write to us in yours.',
      },
    ],
  },
  contact: {
    tag: 'Let’s talk',
    headingBefore: 'Your summer starts with ',
    headingEm: 'one call',
    subtitle:
      'Tell us about the pool you imagine and we’ll visit you anywhere in Alicante or Valencia province, free of charge and with no obligation. Ground survey, design proposal and a fixed quote within two weeks — all in English.',
    info: {
      phoneLabel: 'Phone',
      emailLabel: 'Email',
    },
    form: {
      heading: 'Request your quote',
      name: 'Name',
      namePlaceholder: 'Your name',
      phone: 'Phone',
      phonePlaceholder: '+44 7700 000000',
      email: 'Email address',
      emailPlaceholder: 'you@example.com',
      province: 'Province',
      provincePlaceholder: 'Select a province',
      provinceAlicante: 'Alicante',
      provinceValencia: 'Valencia',
      municipality: 'Town / municipality',
      municipalityPlaceholder: 'e.g. Dénia, Jávea, Gandía…',
      message: 'What pool do you imagine?',
      messagePlaceholder: 'New build, renovation, approximate size, type of plot…',
      optional: 'optional',
      photos: 'Photos of the plot',
      photosHint: 'Up to {max} JPG, PNG or WebP photos, {size} MB each at most.',
      photosAdd: 'Add photos',
      photosPreparing: 'Preparing…',
      photosRemove: 'Remove photo {n}',
      photosTooMany: 'You can send {max} photos at most. The rest were not added.',
      photosTooBig: '“{name}” is larger than {size} MB.',
      photosUnreadable: 'We could not open “{name}”. Please try a JPG, PNG or WebP photo.',
      source: 'How did you hear about us?',
      sourcePlaceholder: 'Select an option',
      sources: {
        recomendacion: 'Recommendation',
        google: 'Google search',
        ia: 'ChatGPT or another AI',
        instagram: 'Instagram',
        anuncio: 'An advert',
        cliente: 'I’m already a customer',
        otro: 'Other',
      },
      privacyBefore: 'I have read and accept the',
      privacyLink: 'privacy policy',
      privacyAfter: '',
      privacyNote: 'We will use your details only to reply, prepare the quote and learn how clients find us.',
      privacyError: 'You must accept the privacy policy.',
      submit: 'Send request',
      sending: 'Sending…',
      genericError: 'The message could not be sent. Please try again.',
      successTitle: 'Message received',
      successBody:
        'Thank you for trusting Flipper Pool. We will call you within 48 hours to arrange the visit.',
    },
  },
  chat: {
    open: 'Open chat',
    launcher: 'Any questions?',
    title: 'Flipper Pool assistant',
    subtitle: 'AI · replies instantly',
    close: 'Close chat',
    greeting: 'Hi! I’m Flipper Pool’s virtual assistant. Ask me anything about our pools or, if you already have an idea, tell me about it and we’ll prepare your quote.',
    suggestions: ['I’d like a quote', 'How long does it take?', 'What guarantee do you offer?'],
    placeholder: 'Type your message…',
    send: 'Send',
    typing: 'Typing…',
    you: 'You',
    sensitive: 'Do not share sensitive data.',
    legalLink: 'Chat legal notice',
    leadSent: 'Request sent. We will get in touch within 48 hours.',
    remaining: 'Messages left:',
    limitConversation: 'You have reached the message limit for this chat. Let’s continue by phone or WhatsApp.',
    limitDaily: 'The chat has reached its limit for today. Let’s continue by phone or WhatsApp.',
    error: 'I couldn’t reply. Please try again or call us.',
    call: 'Call',
  },
  footer: {
    tagline:
      'Concrete pool builders in Alicante and Valencia, Spain. The same craft, the same family, since 1991.',
    copyright: 'Flipper Pool · Concrete pool builders in Alicante and Valencia since 1991',
    cookieSettings: 'Cookie settings',
    madeWith: 'Made with craft, concrete and clear water',
  },
};
