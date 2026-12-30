import type { Dictionary } from './es';

export const de: Dictionary = {
  lang: 'de',
  ogLocale: 'de_DE',
  meta: {
    title: 'Poolbau in Dénia & an der Costa Blanca | Flipper Pool',
    description:
      'Pools aus Spritzbeton in Alicante und Valencia. Familienbetrieb in Dénia seit 1991: Neubau, Sanierung, Wartung. Kostenlose Besichtigung, auf Deutsch.',
  },
  nav: {
    badge: 'seit 1991',
    links: [
      { href: '#servicios', label: 'Leistungen' },
      { href: '#obras', label: 'Galerie' },
      { href: '/de/pool-simulator/', label: 'Simulator' },
    ],
    cta: 'Angebot',
    ctaMobile: 'Angebot anfordern',
    menuAria: 'Menü',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    langAria: 'Sprache wählen',
    sectionsAria: 'Seitenabschnitte',
    // Línea de puntos lateral: el id de cada sección, en el orden de la página
    sections: {
      inicio: 'Start',
      legado: 'Geschichte',
      hemeroteca: 'Archiv',
      servicios: 'Leistungen',
      proceso: 'Ablauf',
      simulador: 'Simulator',
      obras: 'Galerie',
      resenas: 'Bewertungen',
      valor: 'Investition',
      contacto: 'Angebot anfordern',
      preguntas: 'Häufige Fragen',
    },
  },
  hero: {
    kicker: 'Betonpools in Dénia, Alicante und Valencia · Seit 1991',
    title1: 'Die Kunst,',
    title2: 'Wasser zu bauen',
    subtitle:
      'Seit dreieinhalb Jahrzehnten bauen wir maßgefertigte Schwimmbäder aus Spritzbeton zwischen Dénia, Alicante und Valencia. Jedes Projekt ein Unikat, gebaut für Generationen.',
    ctaPrimary: 'Mein Pool beginnt hier',
    ctaSecondary: 'Galerie ansehen',
    scrollAria: 'Zum Inhalt scrollen',
    sealText: 'Flipper Pool · Schwimmbadbau aus Beton · seit 1991 ·',
  },
  marquee: [
    'Pools aus Beton',
    'Gunite & Spritzbeton',
    'Design nach Maß',
    'Sanierung & Modernisierung',
    'Handverlegtes Glasmosaik',
    'Infinity- & Überlaufpools',
    'Komplette Wartung',
  ],
  legacy: {
    tag: 'Unsere Geschichte',
    headingBefore: 'Drei Jahrzehnte formen wir Wasser, ',
    headingEm: 'Stein auf Stein',
    p1: 'Flipper Pool entstand 1991 in Dénia als kleiner Familienbetrieb. Heute bauen wir in den Provinzen Alicante und Valencia mit derselben Sorgfalt, Pool für Pool, mit einem Becken aus Spritzbeton und Oberflächen, die in Würde altern.',
    p2: 'Wir fertigen nicht in Serie und montieren keine Fertigbecken. Jedes Becken entwerfen wir passend zum Grundstück, zum Licht und zum Leben, das es umgeben wird. Deshalb kommen unsere Pools nie aus der Mode: Sie gehören zum Ort.',
    stats: [
      { value: 35, suffix: '', label: 'Jahre Handwerk' },
      { value: 1000, suffix: '+', label: 'Gebaute Pools' },
      { value: 3, suffix: '', label: 'Generationen Poolbauer' },
      { value: 10, suffix: '', label: 'Jahre Garantie auf den Bau' },
    ],
  },
  archive: {
    tag: 'Aus dem Archiv',
    headingBefore: '1991: der Sommer, in dem ',
    headingEm: 'alles begann',
    p1: 'Dieser Ausschnitt erschien zwischen den Boots- und Segelanzeigen der Lokalzeitung — auf Deutsch. Ein gemauerter Pool von 5 × 10 Metern kostete 970.000 Peseten. Heute sind Hunderte dieser Pools an der Costa Blanca noch in Betrieb: Sie sind unsere beste Visitenkarte.',
    p2: 'Der Delfin im Logo hat sein Kostüm gewechselt, aus Peseten wurden Euro — doch das Versprechen bleibt: Pools, die uns überdauern.',
    facts: [
      { label: 'Erschienen in', value: 'Lokalpresse · Dénia' },
      { label: 'Pool 5 × 10 m', value: '970.000 Ptas.' },
      { label: 'Garantie heute', value: '10 Jahre' },
    ],
    caption: 'Unsere erste Anzeige',
    date: 'Sommer 1991',
    stampLine1: 'Original-',
    stampLine2: 'dokument',
    watermark: 'Archiv',
    imgAlt: 'Originalanzeige von Flipper Pool, Schwimmbadbauer in Dénia, aus der Lokalpresse von 1991',
  },
  services: {
    tag: 'Was wir tun',
    headingBefore: 'Ein Handwerk, ',
    headingEm: 'drei Arten',
    headingAfter: ', es zu pflegen',
    serviceLabel: 'Leistung',
    items: [
      {
        title: 'Neubau nach Maß',
        description:
          'Pools aus Spritzbeton, entworfen von Grund auf — in Alicante und Valencia: Geländeanalyse, technische Planung, Aushub, Rohbau und Ausbau. Der Pool, den Sie sich vorstellen, gebaut für immer.',
        tags: ['Spritzbeton', 'Überlaufpool', 'Skimmer'],
      },
      {
        title: 'Sanierung & Modernisierung',
        description:
          'Wir erwecken Pools mit Geschichte zu neuem Leben: Abdichtung, neues Glasmosaik, neue Randsteine und gemauerte Treppen.',
        tags: ['Glasmosaik', 'Abdichtung', 'Beckenrand'],
      },
      {
        title: 'Komplette Wartung',
        description:
          'Wir pflegen, was wir bauen. Jahreswartungsverträge, Saisonstart, Wasseraufbereitung und Reparaturen — mit der Garantie derer, die jeden Winkel Ihres Pools kennen.',
        tags: ['Saison', 'Wasserpflege', 'Reparatur'],
      },
    ],
  },
  process: {
    tag: 'Der Ablauf',
    headingBefore: 'Vom ersten Besuch zum ',
    headingEm: 'ersten Bad',
    subtitle:
      'Eine seit 1991 verfeinerte Methode. Nach der Beauftragung führen wir die Bauarbeiten in rund einer Woche aus, mit ständiger Kommunikation und einem festen Ansprechpartner — auf Deutsch.',
    steps: [
      {
        title: 'Zuhören & Entwurf',
        description:
          'Wir besuchen Ihr Grundstück überall in den Provinzen Alicante und Valencia, hören zu, wie Sie Ihren Sommer leben, und entwerfen einen Pool, der zu Ihrem Haus gehört. Pläne, Rendering und Festpreisangebot — ohne Überraschungen.',
      },
      {
        title: 'Aushub & Rohbau',
        description:
          'Absteckung, Erdarbeiten und Bewehrung des Beckens. Die exakte Geometrie, dank der Jahrzehnte später noch alles passt.',
      },
      {
        title: 'Spritzbeton',
        description:
          'Wir spritzen Beton mit Hochdruck auf die Bewehrung: ein monolithisches Becken ohne Fugen, praktisch unzerstörbar. Unsere Handschrift seit 1991.',
      },
      {
        title: 'Verkleidung & Beckenrand',
        description:
          'Handverlegtes Glasmosaik, ein Beckenrand aus Natur- oder Kunststein und feine Maurerarbeit. Der Moment, in dem aus der Baustelle ein Schwimmbad wird.',
      },
      {
        title: 'Wasser & Übergabe',
        description:
          'Filtertechnik, Beleuchtung und auf Wunsch Smart-Home-Steuerung. Ist das Becken gefüllt, stellen wir das Wasser ein und übergeben Ihnen die Schlüssel zu Ihrem Sommer.',
      },
    ],
  },
  simulator: {
    tag: 'Simulator',
    headingBefore: 'So sähe Ihr Pool ',
    headingEm: 'in Ihrem Garten aus',
    body:
      'Fotografieren Sie Ihren Garten, wählen Sie Ihren Pool und setzen Sie ihn an die richtige Stelle. Kostenlos, ganz einfach und ohne Anmeldung. Gefällt Ihnen das Ergebnis, schicken Sie es uns und wir erstellen ein Angebot.',
    cta: 'Simulator ausprobieren',
    before: 'Ihr Foto',
    after: 'Mit Ihrem Pool',
  },
  gallery: {
    tag: 'Unsere Arbeiten',
    headingBefore: 'Einige ',
    headingEm: 'unserer Pools',
    subtitle: 'Mit Überlauf, Spa, Flachwasserbereich oder Mosaik: jeder nach Maß für Haus und Grundstück.',
    works: [
      {
        photo: 'piscina-vistas-denia',
        title: 'Blick auf Dénia',
        detail: 'Beleuchtung, Flachwasser und Treppe',
        alt: 'Betonpool mit Unterwasserbeleuchtung in der Abenddämmerung, mit Flachwasserbereich, Treppe und Blick auf Burg und Hafen von Dénia',
      },
      {
        photo: 'piscina-con-spa',
        title: 'Pool mit Spa',
        detail: 'Glasmosaik und Naturstein',
        alt: 'Pool mit blauem Mosaik, rundem Spa und Natursteinboden, von oben gesehen',
      },
      {
        photo: 'piscina-jardin-cesped',
        title: 'Im Garten',
        detail: 'Flachwasserbereich und heller Rand',
        alt: 'Rechteckiger Pool mit Flachwasserbereich und hellem Steinrand in einem Garten mit Rasen',
      },
      {
        photo: 'piscina-borde-infinito-mar',
        title: 'Infinity-Pool',
        detail: 'Terrakottaterrasse mit Meerblick',
        alt: 'Infinity-Pool mit Terrakottaterrasse und Meerblick',
      },
      {
        photo: 'piscina-cascada-muro-piedra',
        title: 'Mauer mit Wasserfällen',
        detail: 'Naturstein und zwei Tiefen',
        alt: 'Pool mit zwei Wasserspeiern an einer Natursteinmauer',
      },
      {
        photo: 'piscina-moderna-playa',
        title: 'Moderne Linien',
        detail: 'Flachwasserbereich, Treppe, grauer Boden',
        alt: 'Langer moderner Pool mit Flachwasserbereich, gemauerter Treppe und grauem Boden',
      },
      {
        photo: 'piscina-palmeras-mosaico',
        title: 'Unter Palmen',
        detail: 'Überlaufpool mit Bodenmotiv',
        alt: 'Überlaufpool mit blauem Mosaik und Motiv am Beckenboden, umgeben von Palmen',
      },
      {
        photo: 'piscina-desbordante-olivo',
        title: 'Überlaufpool',
        detail: 'Runde Treppe und heller Stein',
        alt: 'Überlaufpool mit runder Treppe und hellem Steinrand neben einem Olivenbaum',
      },
      {
        photo: 'piscina-gresite-tortuga',
        title: 'Die Schildkröte',
        detail: 'Mosaik nach Maß und Terrakotta',
        alt: 'Pool mit grünem Mosaik, Schildkrötenmotiv am Boden und Terrakottafliesen',
      },
      {
        photo: 'piscina-casa-de-campo',
        title: 'Landhaus',
        detail: 'Breite Stufe und erhöhtes Becken',
        alt: 'Erhöhter Pool mit breiter Stufe vor einem weißen Landhaus',
      },
    ],
    ctaTitle: 'Ihrer könnte der nächste sein',
    ctaLabel: 'Erzählen Sie uns Ihre Idee',
    openAria: 'Bild vergrößern von',
    dialogAria: 'Vergrößertes Bild:',
    closeAria: 'Galerie schließen',
    prevAria: 'Vorheriges Bild',
    nextAria: 'Nächstes Bild',
  },
  testimonials: {
    tag: 'Was man auf Google sagt',
    dotAria: 'Bewertung anzeigen',
    source: 'Google-Bewertung',
    note: 'Bewertungen aus unserem Google-Profil, gekürzt und übersetzt.',
    linkLabel: 'Vollständig auf Google lesen',
    items: [
      'Sie haben unseren Pool in nur einer Woche gebaut. Pünktlichkeit, Preis, Qualität und Können. Ich würde sie ohne Zögern wieder beauftragen.',
      'Die beste Firma der Branche: schnell, professionell, ausgezeichneter Service zu einem vernünftigen Preis.',
      'Sehr zuverlässig: Sie haben gehalten, was sie versprochen haben. Preis, Termine… Wir sind begeistert.',
      'Ich habe den Bau eines 8\u00a0×\u00a04 Pools beauftragt. Hervorragende Fachleute, Qualität, Schnelligkeit und guter Preis.',
      'Sie haben alle unsere Erwartungen übertroffen. Unschlagbares Preis-Leistungs-Verhältnis und sehr guter Kundenservice.',
    ],
  },
  value: {
    tag: 'Eine Investition in Ihr Haus',
    headingBefore: 'Was der Pool kostet, ',
    headingEm: 'kann Ihr Haus zurückgeben',
    body: 'Einen Pool genießt man jeden Sommer, und er steigert auch den Wert Ihrer Immobilie. Laut Fotocasa (2026) erzielen Immobilien mit Pool in einigen Städten Spaniens bis zu 30\u00a0% höhere Preise.',
    figures: [
      { label: 'Ihr Haus ohne Pool', value: '200.000 €' },
      { label: 'Bau des Pools (Beispiel)', value: '20.000 €' },
      { label: 'Mit Pool, bis zu', value: '260.000 €' },
      { label: 'Mehrwert, bis zu', value: '+60.000 €' },
    ],
    note: 'Unverbindliches Beispiel. Weder Wertgutachten noch Angebot. Die 30\u00a0% sind der von Fotocasa ermittelte Höchstwert. Die Wertsteigerung hängt von Immobilie, Lage und Markt ab.',
  },
  faq: {
    tag: 'Häufige Fragen',
    headingBefore: 'Was man uns fragt, ',
    headingEm: 'bevor es losgeht',
    items: [
      {
        question: 'Was macht Flipper Pool und wo?',
        answer:
          'Flipper Pool baut, saniert und wartet Pools aus Spritzbeton in den Provinzen Alicante und Valencia in Spanien. Das Familienunternehmen aus Dénia wurde 1991 gegründet und hat mehr als tausend Pools gebaut.',
      },
      {
        question: 'Wie lange dauert der Bau eines Pools?',
        answer:
          'Nach der Beauftragung führen wir die Bauarbeiten in rund einer Woche aus. Zuvor besichtigen wir das Grundstück und erstellen Designvorschlag und Festpreisangebot in weniger als zwei Wochen.',
      },
      {
        question: 'Was kostet ein Betonpool?',
        answer:
          'Das hängt von Größe, Grundstück und Ausstattung ab. Deshalb besichtigen wir Ihr Grundstück kostenlos und unverbindlich und erstellen ein Festpreisangebot ohne Überraschungen.',
      },
      {
        question: 'Was ist im Angebot enthalten?',
        answer:
          'Das bewehrte Becken aus Spritzbeton, der Wasserkreislauf, die Verkleidung, die gemauerte Treppe, die Filteranlage und der Schaltkasten. Aushub, Genehmigung, Wasser- und Stromanschluss sowie die Füllung kommen hinzu, sofern wir sie nicht schriftlich ins Angebot aufnehmen.',
      },
      {
        question: 'Brauche ich für einen Pool eine Genehmigung?',
        answer:
          'Ja, von der Gemeinde. Der Eigentümer beantragt sie, sofern wir nichts anderes vereinbaren. Grenzabstände und weitere Vorgaben sind von Ort zu Ort verschieden. Deshalb sprechen wir sie bei der Besichtigung an, bevor der Entwurf feststeht.',
      },
      {
        question: 'Steigert ein Pool den Wert einer Immobilie?',
        answer:
          'Ja. Laut dem spanischen Immobilienportal Fotocasa (2026) erzielen Immobilien mit Pool in einigen Städten Spaniens bis zu 30\u00a0% höhere Preise.',
      },
      {
        question: 'Welche Garantie haben die Pools?',
        answer:
          'Auf von Flipper Pool gebaute Pools gibt es 10 Jahre Garantie auf die Bauausführung. Für Rohrleitungen und Elektrik gilt eine eigene Garantie, die im Angebot steht.',
      },
      {
        question: 'Was umfasst eine Poolsanierung?',
        answer:
          'Abdichtung, neues Glasmosaik, neue Randsteine und gemauerte Treppen, je nach Bedarf des Pools.',
      },
      {
        question: 'Gibt es ein Büro oder eine Ausstellung?',
        answer:
          'Wir haben keine Räume mit Publikumsverkehr: Wir kommen zu Ihrem Grundstück.',
      },
      {
        question: 'Welche Sprachen sprechen Sie?',
        answer:
          'Wir richten uns nach der Sprache jedes Kunden. Schreiben Sie uns in Ihrer.',
      },
    ],
  },
  contact: {
    tag: 'Sprechen wir',
    headingBefore: 'Ihr Sommer beginnt mit ',
    headingEm: 'einem Anruf',
    subtitle:
      'Erzählen Sie uns von Ihrem Wunschpool — wir besuchen Sie kostenlos und unverbindlich in den Provinzen Alicante und Valencia. Geländeanalyse, Designvorschlag und Festpreisangebot in weniger als zwei Wochen, auf Deutsch.',
    info: {
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
    },
    form: {
      heading: 'Angebot anfordern',
      name: 'Name',
      namePlaceholder: 'Ihr Name',
      phone: 'Telefon',
      phonePlaceholder: '+49 170 0000000',
      email: 'E-Mail-Adresse',
      emailPlaceholder: 'sie@beispiel.de',
      province: 'Provinz',
      provincePlaceholder: 'Provinz auswählen',
      provinceAlicante: 'Alicante',
      provinceValencia: 'Valencia',
      municipality: 'Gemeinde / Ort',
      municipalityPlaceholder: 'z. B. Dénia, Jávea, Gandía…',
      message: 'Welchen Pool stellen Sie sich vor?',
      messagePlaceholder: 'Neubau, Sanierung, ungefähre Maße, Art des Grundstücks…',
      optional: 'optional',
      photos: 'Fotos vom Grundstück',
      photosHint: 'Bis zu {max} Fotos (JPG, PNG oder WebP), jeweils höchstens {size} MB.',
      photosAdd: 'Fotos hinzufügen',
      photosPreparing: 'Wird vorbereitet…',
      photosRemove: 'Foto {n} entfernen',
      photosTooMany: 'Sie können höchstens {max} Fotos senden. Die übrigen wurden nicht hinzugefügt.',
      photosTooBig: '„{name}“ ist größer als {size} MB.',
      photosUnreadable: '„{name}“ konnte nicht geöffnet werden. Bitte versuchen Sie es mit einem JPG-, PNG- oder WebP-Foto.',
      source: 'Wie haben Sie von uns erfahren?',
      sourcePlaceholder: 'Option auswählen',
      sources: {
        recomendacion: 'Persönliche Empfehlung',
        google: 'Google-Suche',
        ia: 'ChatGPT oder eine andere KI',
        instagram: 'Instagram',
        anuncio: 'Werbeanzeige',
        cliente: 'Ich bin bereits Kunde/Kundin',
        otro: 'Sonstiges',
      },
      privacyBefore: 'Ich habe die',
      privacyLink: 'Datenschutzerklärung',
      privacyAfter: ' gelesen und akzeptiere sie',
      privacyNote: 'Wir verwenden Ihre Daten nur, um Ihnen zu antworten, das Angebot zu erstellen und zu erfahren, wie Kunden auf uns aufmerksam werden.',
      privacyError: 'Bitte akzeptieren Sie die Datenschutzerklärung.',
      submit: 'Anfrage senden',
      sending: 'Wird gesendet…',
      genericError: 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut.',
      successTitle: 'Nachricht erhalten',
      successBody:
        'Vielen Dank für Ihr Vertrauen in Flipper Pool. Wir rufen Sie innerhalb von 48 Stunden an, um den Besuch zu vereinbaren.',
    },
  },
  chat: {
    open: 'Chat öffnen',
    launcher: 'Haben Sie Fragen?',
    title: 'Assistent von Flipper Pool',
    subtitle: 'KI · antwortet sofort',
    close: 'Chat schließen',
    greeting: 'Hallo! Ich bin der virtuelle Assistent von Flipper Pool. Fragen Sie mich alles über unsere Pools oder erzählen Sie mir von Ihrer Idee, und wir erstellen Ihr Angebot.',
    suggestions: ['Ich möchte ein Angebot', 'Wie lange dauert der Bau?', 'Welche Garantie gibt es?'],
    placeholder: 'Nachricht schreiben…',
    send: 'Senden',
    typing: 'Schreibt…',
    you: 'Sie',
    sensitive: 'Bitte keine sensiblen Daten angeben.',
    legalLink: 'Rechtliches zum Chat',
    leadSent: 'Anfrage gesendet. Wir melden uns innerhalb von 48 Stunden bei Ihnen.',
    remaining: 'Verbleibende Nachrichten:',
    limitConversation: 'Sie haben das Nachrichtenlimit dieses Chats erreicht. Gern weiter per Telefon oder WhatsApp.',
    limitDaily: 'Der Chat hat sein Tageslimit erreicht. Gern weiter per Telefon oder WhatsApp.',
    error: 'Ich konnte nicht antworten. Bitte versuchen Sie es erneut oder rufen Sie uns an.',
    call: 'Anrufen',
  },
  footer: {
    tagline:
      'Schwimmbadbau aus Beton in Alicante und Valencia, Spanien. Dasselbe Handwerk, dieselbe Familie, seit 1991.',
    copyright: 'Flipper Pool · Schwimmbadbau in Alicante und Valencia seit 1991',
    cookieSettings: 'Cookie-Einstellungen',
    madeWith: 'Gemacht mit Handwerk, Beton und klarem Wasser',
  },
};
