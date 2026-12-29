import type { LocaleCode } from './index';
import type { ServicePage } from './service-routes';

interface Section {
  heading: string;
  body?: string[];
  list?: { title: string; text: string }[];
}

interface Page {
  meta: { title: string; description: string };
  heading: string;
  intro: string;
  sections: Section[];
  faq: { question: string; answer: string }[];
}

interface ServiceTexts {
  home: string;
  breadcrumbAria: string;
  quote: string;
  call: string;
  imageNote: string;
  faqHeading: string;
  closing: { heading: string; text: string; simulator: string };
  related: string;
  pages: Record<ServicePage, Page>;
}

const es: ServiceTexts = {
  home: 'Inicio',
  breadcrumbAria: 'Ruta de navegación',
  quote: 'Pedir presupuesto',
  call: 'Llamar',
  imageNote: 'Imagen ilustrativa',
  faqHeading: 'Preguntas frecuentes',
  closing: {
    heading: '¿Hablamos de tu piscina?',
    text: 'Visitamos tu terreno gratis y sin compromiso en las provincias de Alicante y Valencia. En menos de dos semanas tienes la propuesta y el presupuesto cerrado.',
    simulator: 'Ver una piscina en una foto de tu jardín',
  },
  related: 'También te puede interesar',
  pages: {
    construction: {
      meta: {
        title: 'Construcción de piscinas en Dénia | Flipper Pool',
        description:
          'Construimos piscinas de obra a medida en Dénia y la Marina Alta desde 1991. Hormigón gunitado, 10 años de garantía y presupuesto cerrado. Visita gratis.',
      },
      heading: 'Construcción de piscinas en Dénia',
      intro:
        'Somos una empresa familiar de Dénia y construimos piscinas de obra desde 1991. Llevamos más de mil. Cada una se diseña para su terreno, se hace con hormigón gunitado y tiene 10 años de garantía de obra.',
      sections: [
        {
          heading: 'Cada zona de Dénia pide una obra distinta',
          body: [
            'No es lo mismo excavar en la arena de Les Marines que en la roca de Les Rotes o en una ladera del Montgó. El terreno decide cómo se excava, cómo se refuerza el vaso y por dónde entran las máquinas. Por eso lo primero es ir a verlo.',
          ],
          list: [
            { title: 'Cerca de la playa', text: 'El suelo suele ser arenoso y el agua puede estar a poca profundidad. Hay que tenerlo en cuenta antes de excavar.' },
            { title: 'Terreno con roca', text: 'Excavar cuesta más, pero la base es firme.' },
            { title: 'Parcela en pendiente', text: 'Se puede aprovechar el desnivel, por ejemplo con una piscina desbordante hacia las vistas.' },
          ],
        },
        {
          heading: 'Por qué hormigón gunitado',
          body: [
            'El gunitado consiste en proyectar hormigón a alta presión sobre una armadura de acero. El resultado es un vaso de una sola pieza, sin juntas, que admite cualquier forma y medida.',
            'No instalamos piscinas prefabricadas. Al hacer el vaso en tu terreno, la piscina se adapta a la parcela, y no al revés.',
          ],
        },
        {
          heading: 'Cómo trabajamos',
          list: [
            { title: '1. Visita y diseño', text: 'Vemos el terreno, escuchamos lo que quieres y preparamos planos, render y presupuesto cerrado.' },
            { title: '2. Excavación y estructura', text: 'Replanteo, movimiento de tierras y ferrallado del vaso.' },
            { title: '3. Gunitado', text: 'Proyectamos el hormigón sobre la armadura.' },
            { title: '4. Revestimiento y coronación', text: 'Gresite colocado a mano y piedra natural en el borde.' },
            { title: '5. Puesta en marcha', text: 'Instalamos la depuración y la iluminación, llenamos la piscina y equilibramos el agua.' },
          ],
        },
        {
          heading: 'También en Jávea, Moraira, Calpe y el resto de la zona',
          body: [
            'Estamos en Dénia, pero trabajamos en toda la provincia de Alicante y en la de Valencia: Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía y donde esté tu casa. La visita es gratis en cualquier punto de las dos provincias.',
          ],
        },
      ],
      faq: [
        { question: '¿Cuánto se tarda en construir la piscina?', answer: 'Una vez contratada, hacemos la obra en alrededor de una semana. Antes hay que visitar el terreno y preparar el diseño y el presupuesto, que tardan menos de dos semanas. El permiso municipal va aparte y su plazo depende de cada ayuntamiento.' },
        { question: '¿Necesito permiso para hacer una piscina en Dénia?', answer: 'Sí, hace falta la autorización del ayuntamiento. Los requisitos, como la distancia a los lindes, dependen del municipio y de la parcela, así que conviene consultarlos antes de cerrar el diseño. Lo hablamos en la visita.' },
        { question: '¿Qué garantía tiene?', answer: 'Las piscinas que construimos tienen 10 años de garantía de obra.' },
        { question: '¿Puedo elegir la forma y el tamaño?', answer: 'Sí. El vaso se hace a medida: rectangular, curvo, con escalera de obra, con playa o desbordante, según lo que permita el terreno.' },
      ],
    },
    renovation: {
      meta: {
        title: 'Reforma de piscinas en Dénia y Alicante | Flipper Pool',
        description:
          'Reformamos piscinas de obra en Alicante y Valencia: impermeabilización, cambio de gresite, coronación y escaleras. Visita gratis y presupuesto cerrado.',
      },
      heading: 'Reforma de piscinas en Dénia, Alicante y Valencia',
      intro:
        'Una piscina de obra con años casi nunca hay que tirarla. Si el vaso está sano, se puede impermeabilizar, cambiar el gresite y renovar el borde para que vuelva a estar como nueva.',
      sections: [
        {
          heading: 'Señales de que tu piscina necesita una reforma',
          list: [
            { title: 'Pierde agua', text: 'Rellenas más de lo normal, incluso cuando no hace calor ni viento.' },
            { title: 'Se cae el gresite', text: 'Faltan teselas, cortan al pisar o la junta está gastada.' },
            { title: 'Hay grietas', text: 'Pueden ser solo del revestimiento o venir del vaso. Hay que verlas para saberlo.' },
            { title: 'El borde se mueve', text: 'Piedras sueltas, rotas o que resbalan alrededor del agua.' },
            { title: 'Cuesta entrar y salir', text: 'Una escalera de obra es más cómoda y segura que una metálica.' },
          ],
        },
        {
          heading: 'Cómo saber si pierde agua: la prueba del cubo',
          body: [
            'Pon un cubo con agua sobre un escalón de la piscina, de modo que el agua de dentro quede a la misma altura que la de fuera. Marca los dos niveles y espera 24 horas sin bañarte y con la depuradora parada.',
            'Si los dos bajan igual, es evaporación. Si la piscina baja claramente más que el cubo, es probable que haya una fuga.',
          ],
        },
        {
          heading: 'Qué hacemos en una reforma',
          list: [
            { title: 'Impermeabilización', text: 'Tratamos el interior del vaso para que deje de perder agua.' },
            { title: 'Cambio de gresite', text: 'Quitamos el revestimiento viejo y colocamos el nuevo a mano.' },
            { title: 'Coronación de piedra', text: 'Cambiamos el borde por piedra natural.' },
            { title: 'Escaleras de obra', text: 'Construimos una escalera dentro del vaso, revestida igual que el resto.' },
          ],
          body: ['No todas las piscinas necesitan todo. En la visita te decimos qué hace falta y qué puede esperar.'],
        },
        {
          heading: '¿Has comprado una casa con piscina?',
          body: [
            'Es un caso muy habitual en la Costa Blanca: la casa gusta, pero la piscina lleva años sin tocarse. Lo mejor es revisarla antes de llenarla y de la temporada de baño. En otoño e invierno se trabaja sin quitarte días de piscina.',
          ],
        },
      ],
      faq: [
        { question: '¿Cuánto cuesta reformar una piscina?', answer: 'Depende del tamaño, del estado del vaso y de los acabados que elijas. Visitamos la piscina gratis y te damos un presupuesto cerrado.' },
        { question: '¿Hay que vaciar la piscina?', answer: 'Para impermeabilizar o cambiar el gresite, sí. No la vacíes por tu cuenta sin consultarlo: si hay agua en el subsuelo, un vaso vacío puede dañarse.' },
        { question: '¿Reformáis piscinas que no habéis construido?', answer: 'Sí. No hace falta que la piscina sea nuestra.' },
        { question: '¿Puedo enviar fotos antes de la visita?', answer: 'Sí. En el formulario de presupuesto puedes añadir hasta cinco fotos. Nos ayudan a llegar a la visita con una idea de lo que necesita.' },
      ],
    },
    cost: {
      meta: {
        title: '¿Cuánto cuesta una piscina de obra? | Flipper Pool',
        description:
          'Qué hace subir o bajar el precio de una piscina de obra: medidas, terreno, tipo de vaso y acabados. Y cómo comparar presupuestos sin llevarte sorpresas.',
      },
      heading: '¿Cuánto cuesta una piscina de obra?',
      intro:
        'Depende de cuatro cosas: las medidas, el terreno, el tipo de piscina y los acabados. Dos piscinas del mismo tamaño pueden costar muy distinto, por eso no damos un precio sin ver antes el sitio. Aquí te explicamos qué pesa en la cuenta.',
      sections: [
        {
          heading: 'Lo que más influye en el precio',
          list: [
            { title: 'Medidas y profundidad', text: 'Más metros son más excavación, más hormigón y más revestimiento. La profundidad cuenta tanto como el largo.' },
            { title: 'Terreno', text: 'La roca, la pendiente o el agua en el subsuelo complican la obra.' },
            { title: 'Acceso', text: 'Si las máquinas no llegan bien hasta el jardín, el trabajo es más lento.' },
            { title: 'Skimmer o desbordante', text: 'La desbordante necesita un canal y un depósito que recojan el agua que rebosa, así que es más cara.' },
            { title: 'Acabados', text: 'El gresite, la piedra del borde, la escalera, la playa o la iluminación cambian el total.' },
          ],
        },
        {
          heading: 'Cómo ajustar el presupuesto sin perder calidad',
          list: [
            { title: 'Elige una forma sencilla', text: 'Un rectángulo es más fácil de construir y de cubrir que una forma libre.' },
            { title: 'No la hagas más honda de lo necesario', text: 'Si no vas a saltar de cabeza, no necesitas tanta profundidad. También gastarás menos agua.' },
            { title: 'No ahorres en el vaso', text: 'El gresite se puede cambiar dentro de unos años. La estructura, no.' },
          ],
        },
        {
          heading: 'Qué mirar al comparar presupuestos',
          body: [
            'El más barato puede salir caro si deja cosas fuera. Pide que quede por escrito si incluye todo esto:',
          ],
          list: [
            { title: 'Tierras', text: 'La excavación y la retirada de lo que se saca.' },
            { title: 'Estructura', text: 'De qué material es el vaso y cómo va reforzado.' },
            { title: 'Acabados', text: 'Qué gresite y qué piedra, no solo «revestimiento».' },
            { title: 'Instalación', text: 'Depuración, iluminación y puesta en marcha.' },
            { title: 'Permisos y garantía', text: 'Quién se ocupa de los permisos y cuántos años cubre la garantía.' },
          ],
        },
        {
          heading: 'De 970.000 pesetas a hoy',
          body: [
            'En 1991 anunciábamos en el periódico de Dénia una piscina de obra de 5 × 10 metros por 970.000 pesetas. Los precios han cambiado, pero la forma de trabajar no: vamos a ver el terreno y damos un presupuesto cerrado, que es el que se paga.',
          ],
        },
      ],
      faq: [
        { question: '¿Cobráis la visita o el presupuesto?', answer: 'No. La visita es gratis y sin compromiso en las provincias de Alicante y Valencia.' },
        { question: '¿Cuánto tarda el presupuesto?', answer: 'Preparamos la propuesta de diseño y el presupuesto cerrado en menos de dos semanas.' },
        { question: '¿Es más barato reformar que hacer una nueva?', answer: 'Si el vaso está sano, lo normal es que sí, porque te ahorras la excavación y la estructura. Si está muy dañado, hay que valorarlo.' },
        { question: '¿Qué gastos tiene después una piscina?', answer: 'Agua, electricidad de la depuradora, productos para el agua y mantenimiento. Dependen sobre todo del tamaño y del uso.' },
      ],
    },
  },
};

const en: ServiceTexts = {
  home: 'Home',
  breadcrumbAria: 'Breadcrumb',
  quote: 'Get a quote',
  call: 'Call',
  imageNote: 'Illustrative image',
  faqHeading: 'Frequently asked questions',
  closing: {
    heading: 'Shall we talk about your pool?',
    text: 'We visit your plot free of charge and with no obligation anywhere in Alicante or Valencia province. You will have the design proposal and a fixed quote within two weeks.',
    simulator: 'See a pool in a photo of your garden',
  },
  related: 'You may also like',
  pages: {
    construction: {
      meta: {
        title: 'Pool Construction in Dénia, Spain | Flipper Pool',
        description:
          'Custom concrete swimming pools in Dénia, Jávea and Moraira, built by a local family firm since 1991. 10-year warranty, fixed quote and free visit.',
      },
      heading: 'Swimming pool construction in Dénia',
      intro:
        'We are a family business from Dénia and have been building concrete pools since 1991: more than a thousand so far. Each one is designed for its plot, built in gunite and covered by a 10-year construction warranty.',
      sections: [
        {
          heading: 'Building in Spain, explained in your language',
          body: [
            'Having a pool built in a country that is not your own raises plenty of questions: permits, timings, who to call when something is unclear. You have one point of contact from the first visit to the first swim, and we adapt to your language.',
            'The price is a fixed quote, agreed before work starts.',
          ],
        },
        {
          heading: 'Every part of Dénia is different ground',
          body: [
            'Digging in the sand of Les Marines is nothing like digging in the rock of Les Rotes or on the slopes of the Montgó. The ground decides how we excavate, how the shell is reinforced and how the machinery gets in. That is why we always come and look first.',
          ],
          list: [
            { title: 'Near the beach', text: 'The soil is often sandy and there may be water not far down. This has to be planned for before digging.' },
            { title: 'Rocky plots', text: 'Excavation takes more work, but the base is solid.' },
            { title: 'Sloping plots', text: 'The drop can work in your favour, for example with an infinity edge facing the view.' },
          ],
        },
        {
          heading: 'Why gunite concrete',
          body: [
            'Gunite is concrete sprayed at high pressure onto a steel frame. The result is a one-piece shell with no joints, in any shape or size.',
            'We do not fit prefabricated pools. Because the shell is built on site, the pool adapts to your plot and not the other way round.',
          ],
        },
        {
          heading: 'How we work',
          list: [
            { title: '1. Visit and design', text: 'We see the plot, listen to what you want and prepare plans, a render and a fixed quote.' },
            { title: '2. Excavation and structure', text: 'Setting out, earthworks and steel reinforcement.' },
            { title: '3. Gunite', text: 'We spray the concrete onto the steel frame.' },
            { title: '4. Tiling and coping', text: 'Hand-laid glass mosaic and natural stone around the edge.' },
            { title: '5. Handover', text: 'We install filtration and lighting, fill the pool and balance the water.' },
          ],
        },
        {
          heading: 'Also in Jávea, Moraira, Calpe and nearby',
          body: [
            'We are based in Dénia and work throughout the provinces of Alicante and Valencia: Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía and wherever your home is. The visit is free anywhere in both provinces.',
          ],
        },
      ],
      faq: [
        { question: 'How long does it take to build the pool?', answer: 'Once you hire us, we complete the works in around one week. Before that, the visit, design and quote take less than two weeks. The town hall permit is separate and its timing depends on each municipality.' },
        { question: 'Do I need a permit to build a pool in Dénia?', answer: 'Yes, you need authorisation from the town hall. The requirements, such as the distance to the plot boundaries, depend on the municipality and the plot, so check them before settling the design. We go over this during the visit.' },
        { question: 'What warranty do I get?', answer: 'The pools we build come with a 10-year construction warranty.' },
        { question: 'Can I choose the shape and size?', answer: 'Yes. The shell is made to measure: rectangular, curved, with built-in steps, a shallow beach area or an infinity edge, depending on what the plot allows.' },
      ],
    },
    renovation: {
      meta: {
        title: 'Swimming Pool Renovation, Costa Blanca | Flipper Pool',
        description:
          'Concrete pool renovation in Dénia, Jávea and across Alicante and Valencia: waterproofing, retiling, coping and steps. Free visit and fixed quote.',
      },
      heading: 'Swimming pool renovation on the Costa Blanca',
      intro:
        'An old concrete pool rarely needs to be demolished. If the shell is sound, it can be waterproofed, retiled and given a new edge, and it will look new again.',
      sections: [
        {
          heading: 'Bought a house with a tired pool?',
          body: [
            'It happens a lot on the Costa Blanca: you love the house, but nobody has touched the pool for years. Have it looked at before you fill it and before the swimming season starts. Work done in autumn or winter does not cost you any pool days.',
          ],
        },
        {
          heading: 'Signs that your pool needs renovating',
          list: [
            { title: 'It loses water', text: 'You top it up more than usual, even without heat or wind.' },
            { title: 'Tiles are coming off', text: 'Pieces are missing, edges feel sharp underfoot or the grout has worn away.' },
            { title: 'There are cracks', text: 'They may only affect the finish or come from the shell itself. They need to be seen in person.' },
            { title: 'The edge is loose', text: 'Coping stones that move, are broken or get slippery.' },
            { title: 'Getting in and out is hard', text: 'Built-in steps are safer and more comfortable than a metal ladder.' },
          ],
        },
        {
          heading: 'Is it leaking? Try the bucket test',
          body: [
            'Stand a bucket of water on a pool step so that the water inside is level with the water outside. Mark both levels and wait 24 hours, with nobody swimming and the pump switched off.',
            'If both drop by the same amount, it is evaporation. If the pool drops clearly more than the bucket, there is probably a leak.',
          ],
        },
        {
          heading: 'What we do',
          body: ['Not every pool needs everything. During the visit we tell you what is necessary and what can wait.'],
          list: [
            { title: 'Waterproofing', text: 'We treat the inside of the shell so that it stops losing water.' },
            { title: 'Retiling', text: 'We remove the old finish and lay new glass mosaic by hand.' },
            { title: 'Stone coping', text: 'We replace the edge with natural stone.' },
            { title: 'Built-in steps', text: 'We build steps inside the pool, finished like the rest.' },
          ],
        },
      ],
      faq: [
        { question: 'How much does it cost to renovate a pool?', answer: 'It depends on the size, the condition of the shell and the finishes you choose. We visit the pool free of charge and give you a fixed quote.' },
        { question: 'Does the pool have to be emptied?', answer: 'For waterproofing or retiling, yes. Do not empty it yourself without asking first: if there is water in the ground, an empty shell can be damaged.' },
        { question: 'Do you renovate pools built by others?', answer: 'Yes. It does not have to be one of ours.' },
        { question: 'Can I send photos before the visit?', answer: 'Yes. You can add up to five photos to the quote form. They help us arrive with an idea of what the pool needs.' },
      ],
    },
    cost: {
      meta: {
        title: 'How Much Does a Pool Cost in Spain? | Flipper Pool',
        description:
          'What makes a concrete pool in Spain cost more or less: size, ground, type of pool and finishes. And how to compare quotes without nasty surprises.',
      },
      heading: 'How much does a swimming pool cost in Spain?',
      intro:
        'It comes down to four things: size, ground, type of pool and finishes. Two pools of the same size can cost very different amounts, so we do not give a price without seeing the plot. Here is what makes the difference.',
      sections: [
        {
          heading: 'What affects the price most',
          list: [
            { title: 'Size and depth', text: 'More metres mean more digging, more concrete and more tiling. Depth counts as much as length.' },
            { title: 'Ground', text: 'Rock, slopes or water in the ground make the job harder.' },
            { title: 'Access', text: 'If machinery cannot easily reach the garden, the work is slower.' },
            { title: 'Skimmer or infinity', text: 'An infinity pool needs a channel and a tank to collect the overflowing water, so it costs more.' },
            { title: 'Finishes', text: 'Mosaic, coping stone, steps, a shallow beach area and lighting all change the total.' },
          ],
        },
        {
          heading: 'How to spend less without losing quality',
          list: [
            { title: 'Choose a simple shape', text: 'A rectangle is easier to build and to cover than a freeform pool.' },
            { title: 'Do not go deeper than you need', text: 'If nobody is going to dive, you do not need the depth. You will use less water too.' },
            { title: 'Do not cut corners on the shell', text: 'Tiles can be replaced in a few years. The structure cannot.' },
          ],
        },
        {
          heading: 'What to check when comparing quotes',
          body: ['The cheapest quote can turn out expensive if it leaves things out. Ask for all of this in writing:'],
          list: [
            { title: 'Earthworks', text: 'Digging and taking the soil away.' },
            { title: 'Structure', text: 'What the shell is made of and how it is reinforced.' },
            { title: 'Finishes', text: 'Which mosaic and which stone, not just “tiling”.' },
            { title: 'Equipment', text: 'Filtration, lighting and start-up.' },
            { title: 'Permits and warranty', text: 'Who deals with the permits and how many years the warranty covers.' },
          ],
        },
        {
          heading: 'From 970,000 pesetas to today',
          body: [
            'In 1991 we advertised a 5 × 10 metre concrete pool in the Dénia newspaper for 970,000 pesetas. Prices have changed, but the way we work has not: we come to see the plot and give you a fixed quote, and that is what you pay.',
          ],
        },
      ],
      faq: [
        { question: 'Do you charge for the visit or the quote?', answer: 'No. The visit is free and without obligation in the provinces of Alicante and Valencia.' },
        { question: 'How long does the quote take?', answer: 'We prepare the design proposal and the fixed quote in less than two weeks.' },
        { question: 'Is renovating cheaper than building a new pool?', answer: 'If the shell is sound, it usually is, because you save the excavation and the structure. If it is badly damaged, it needs to be assessed.' },
        { question: 'What are the running costs of a pool?', answer: 'Water, electricity for the pump, water treatment products and maintenance. They depend mainly on size and use.' },
      ],
    },
  },
};

const de: ServiceTexts = {
  home: 'Startseite',
  breadcrumbAria: 'Navigationspfad',
  quote: 'Angebot anfordern',
  call: 'Anrufen',
  imageNote: 'Beispielbild',
  faqHeading: 'Häufige Fragen',
  closing: {
    heading: 'Sprechen wir über Ihren Pool?',
    text: 'Wir besichtigen Ihr Grundstück kostenlos und unverbindlich in den Provinzen Alicante und Valencia. In weniger als zwei Wochen haben Sie den Entwurf und ein Festpreisangebot.',
    simulator: 'Einen Pool auf einem Foto Ihres Gartens ansehen',
  },
  related: 'Das könnte Sie auch interessieren',
  pages: {
    construction: {
      meta: {
        title: 'Poolbau in Dénia, Jávea und Moraira | Flipper Pool',
        description:
          'Betonpools nach Maß in Dénia und Umgebung, gebaut vom Familienbetrieb seit 1991. 10 Jahre Garantie, Festpreisangebot und kostenlose Besichtigung.',
      },
      heading: 'Poolbau in Dénia',
      intro:
        'Wir sind ein Familienbetrieb aus Dénia und bauen seit 1991 Betonpools, inzwischen mehr als tausend. Jeder wird für sein Grundstück entworfen, aus Spritzbeton gebaut und hat 10 Jahre Garantie auf die Bauausführung.',
      sections: [
        {
          heading: 'Bauen in Spanien, in Ihrer Sprache erklärt',
          body: [
            'Wer im Ausland einen Pool bauen lässt, hat viele Fragen: Genehmigung, Zeitplan, Ansprechpartner. Bei uns haben Sie vom ersten Besuch bis zum ersten Bad eine feste Kontaktperson, und wir richten uns nach Ihrer Sprache.',
            'Der Preis steht als Festpreisangebot fest, bevor die Arbeiten beginnen.',
          ],
        },
        {
          heading: 'In Dénia ist jeder Boden anders',
          body: [
            'Im Sand von Les Marines gräbt man anders als im Fels von Les Rotes oder am Hang des Montgó. Der Boden bestimmt, wie ausgehoben wird, wie das Becken bewehrt wird und wie die Maschinen auf das Grundstück kommen. Deshalb sehen wir es uns zuerst an.',
          ],
          list: [
            { title: 'In Strandnähe', text: 'Der Boden ist oft sandig, und das Grundwasser kann nah an der Oberfläche stehen. Das muss vor dem Aushub eingeplant werden.' },
            { title: 'Felsiger Boden', text: 'Der Aushub ist aufwendiger, dafür ist der Untergrund fest.' },
            { title: 'Hanglage', text: 'Das Gefälle lässt sich nutzen, zum Beispiel für einen Infinity-Pool mit Blick ins Weite.' },
          ],
        },
        {
          heading: 'Warum Spritzbeton',
          body: [
            'Spritzbeton wird mit Hochdruck auf eine Stahlbewehrung aufgetragen. So entsteht ein Becken aus einem Stück, ohne Fugen und in jeder Form und Größe.',
            'Fertigbecken bauen wir nicht ein. Weil das Becken vor Ort entsteht, passt sich der Pool dem Grundstück an und nicht umgekehrt.',
          ],
        },
        {
          heading: 'So arbeiten wir',
          list: [
            { title: '1. Besuch und Entwurf', text: 'Wir sehen uns das Grundstück an, hören zu und erstellen Pläne, Rendering und Festpreisangebot.' },
            { title: '2. Aushub und Rohbau', text: 'Absteckung, Erdarbeiten und Bewehrung des Beckens.' },
            { title: '3. Spritzbeton', text: 'Wir spritzen den Beton auf die Bewehrung.' },
            { title: '4. Verkleidung und Beckenrand', text: 'Handverlegtes Glasmosaik und Naturstein am Rand.' },
            { title: '5. Übergabe', text: 'Wir installieren Filtertechnik und Beleuchtung, füllen das Becken und stellen das Wasser ein.' },
          ],
        },
        {
          heading: 'Auch in Jávea, Moraira, Calpe und Umgebung',
          body: [
            'Wir sind in Dénia zu Hause und arbeiten in den gesamten Provinzen Alicante und Valencia: Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía und überall dort, wo Ihr Haus steht. Die Besichtigung ist in beiden Provinzen kostenlos.',
          ],
        },
      ],
      faq: [
        { question: 'Wie lange dauert der Bau?', answer: 'Nach der Beauftragung führen wir die Bauarbeiten in rund einer Woche aus. Besichtigung, Entwurf und Angebot dauern vorher weniger als zwei Wochen. Die Genehmigung der Gemeinde kommt hinzu, ihre Dauer ist von Ort zu Ort verschieden.' },
        { question: 'Brauche ich in Dénia eine Genehmigung für einen Pool?', answer: 'Ja, Sie brauchen die Genehmigung der Gemeinde. Vorgaben wie der Abstand zur Grundstücksgrenze hängen von Gemeinde und Grundstück ab und sollten vor dem endgültigen Entwurf geklärt sein. Wir sprechen das bei der Besichtigung an.' },
        { question: 'Welche Garantie gibt es?', answer: 'Auf die von uns gebauten Pools gibt es 10 Jahre Garantie auf die Bauausführung.' },
        { question: 'Kann ich Form und Größe wählen?', answer: 'Ja. Das Becken wird nach Maß gebaut: rechteckig, geschwungen, mit gemauerter Treppe, mit Flachwasserbereich oder als Überlaufpool, je nachdem, was das Grundstück zulässt.' },
      ],
    },
    renovation: {
      meta: {
        title: 'Poolsanierung an der Costa Blanca | Flipper Pool',
        description:
          'Sanierung von Betonpools in Dénia, Alicante und Valencia: Abdichtung, neues Glasmosaik, Beckenrand und Treppen. Kostenlose Besichtigung, Festpreis.',
      },
      heading: 'Poolsanierung an der Costa Blanca',
      intro:
        'Ein alter Betonpool muss selten abgerissen werden. Ist das Becken intakt, lässt es sich abdichten, neu verkleiden und mit einem neuen Rand versehen. Danach sieht es wieder aus wie neu.',
      sections: [
        {
          heading: 'Haus mit altem Pool gekauft?',
          body: [
            'An der Costa Blanca kommt das oft vor: Das Haus gefällt, aber am Pool wurde seit Jahren nichts gemacht. Lassen Sie ihn prüfen, bevor Sie ihn füllen und bevor die Badesaison beginnt. Bei Arbeiten im Herbst oder Winter verlieren Sie keine Badetage.',
          ],
        },
        {
          heading: 'Woran Sie erkennen, dass Ihr Pool saniert werden muss',
          list: [
            { title: 'Er verliert Wasser', text: 'Sie füllen mehr nach als sonst, auch ohne Hitze oder Wind.' },
            { title: 'Mosaik löst sich', text: 'Steinchen fehlen, Kanten sind scharf oder die Fugen ausgewaschen.' },
            { title: 'Es gibt Risse', text: 'Sie können nur die Verkleidung betreffen oder vom Becken selbst kommen. Das lässt sich nur vor Ort klären.' },
            { title: 'Der Rand ist lose', text: 'Randsteine wackeln, sind gebrochen oder rutschig.' },
            { title: 'Ein- und Ausstieg sind mühsam', text: 'Eine gemauerte Treppe ist bequemer und sicherer als eine Metallleiter.' },
          ],
        },
        {
          heading: 'Ist der Pool undicht? Der Eimertest',
          body: [
            'Stellen Sie einen Eimer Wasser so auf eine Poolstufe, dass das Wasser innen und außen gleich hoch steht. Markieren Sie beide Wasserstände und warten Sie 24 Stunden, ohne zu baden und mit ausgeschalteter Pumpe.',
            'Sinken beide gleich, ist es Verdunstung. Sinkt der Pool deutlich stärker als der Eimer, ist er wahrscheinlich undicht.',
          ],
        },
        {
          heading: 'Was wir machen',
          body: ['Nicht jeder Pool braucht alles. Bei der Besichtigung sagen wir Ihnen, was nötig ist und was warten kann.'],
          list: [
            { title: 'Abdichtung', text: 'Wir behandeln das Becken von innen, damit es kein Wasser mehr verliert.' },
            { title: 'Neues Glasmosaik', text: 'Wir entfernen die alte Verkleidung und verlegen die neue von Hand.' },
            { title: 'Beckenrand aus Stein', text: 'Wir ersetzen den Rand durch Naturstein.' },
            { title: 'Gemauerte Treppen', text: 'Wir bauen eine Treppe in das Becken, verkleidet wie der Rest.' },
          ],
        },
      ],
      faq: [
        { question: 'Was kostet eine Poolsanierung?', answer: 'Das hängt von der Größe, dem Zustand des Beckens und der gewünschten Verkleidung ab. Wir sehen uns den Pool kostenlos an und machen Ihnen ein Festpreisangebot.' },
        { question: 'Muss der Pool geleert werden?', answer: 'Für Abdichtung oder neues Mosaik ja. Leeren Sie ihn nicht auf eigene Faust: Steht Grundwasser im Boden, kann ein leeres Becken Schaden nehmen.' },
        { question: 'Sanieren Sie auch Pools anderer Firmen?', answer: 'Ja. Der Pool muss nicht von uns gebaut sein.' },
        { question: 'Kann ich vorab Fotos schicken?', answer: 'Ja. Im Anfrageformular können Sie bis zu fünf Fotos anhängen. So wissen wir vor der Besichtigung schon ungefähr, was der Pool braucht.' },
      ],
    },
    cost: {
      meta: {
        title: 'Was kostet ein Pool in Spanien? | Flipper Pool',
        description:
          'Was einen Betonpool in Spanien teurer oder günstiger macht: Größe, Boden, Bauart und Verkleidung. Und wie Sie Angebote richtig vergleichen.',
      },
      heading: 'Was kostet ein Pool in Spanien?',
      intro:
        'Vier Dinge entscheiden: Größe, Boden, Bauart und Verkleidung. Zwei gleich große Pools können sehr unterschiedlich viel kosten. Deshalb nennen wir keinen Preis, ohne das Grundstück gesehen zu haben. Hier lesen Sie, worauf es ankommt.',
      sections: [
        {
          heading: 'Was den Preis am stärksten beeinflusst',
          list: [
            { title: 'Größe und Tiefe', text: 'Mehr Meter bedeuten mehr Aushub, mehr Beton und mehr Mosaik. Die Tiefe zählt genauso wie die Länge.' },
            { title: 'Boden', text: 'Fels, Hanglage oder Grundwasser machen die Arbeit aufwendiger.' },
            { title: 'Zufahrt', text: 'Kommen die Maschinen schlecht in den Garten, dauert die Arbeit länger.' },
            { title: 'Skimmer oder Überlauf', text: 'Ein Überlaufpool braucht eine Rinne und einen Behälter für das überlaufende Wasser und ist deshalb teurer.' },
            { title: 'Ausstattung', text: 'Mosaik, Randsteine, Treppe, Flachwasserbereich und Beleuchtung verändern die Summe.' },
          ],
        },
        {
          heading: 'Sparen, ohne an Qualität zu verlieren',
          list: [
            { title: 'Eine einfache Form wählen', text: 'Ein Rechteck lässt sich leichter bauen und abdecken als eine freie Form.' },
            { title: 'Nicht tiefer als nötig', text: 'Wenn niemand hineinspringt, brauchen Sie keine große Tiefe. Sie verbrauchen auch weniger Wasser.' },
            { title: 'Nicht am Becken sparen', text: 'Mosaik kann man in einigen Jahren erneuern. Den Rohbau nicht.' },
          ],
        },
        {
          heading: 'Worauf Sie beim Vergleichen achten sollten',
          body: ['Das günstigste Angebot kann teuer werden, wenn etwas fehlt. Lassen Sie sich diese Punkte schriftlich geben:'],
          list: [
            { title: 'Erdarbeiten', text: 'Aushub und Abtransport der Erde.' },
            { title: 'Rohbau', text: 'Woraus das Becken besteht und wie es bewehrt ist.' },
            { title: 'Verkleidung', text: 'Welches Mosaik und welcher Stein, nicht nur „Verkleidung“.' },
            { title: 'Technik', text: 'Filteranlage, Beleuchtung und Inbetriebnahme.' },
            { title: 'Genehmigung und Garantie', text: 'Wer sich um die Genehmigung kümmert und wie viele Jahre die Garantie gilt.' },
          ],
        },
        {
          heading: 'Von 970.000 Peseten bis heute',
          body: [
            '1991 warben wir in der Zeitung von Dénia für einen Betonpool von 5 × 10 Metern für 970.000 Peseten. Die Preise haben sich geändert, unsere Arbeitsweise nicht: Wir sehen uns das Grundstück an und machen ein Festpreisangebot. Diesen Preis zahlen Sie.',
          ],
        },
      ],
      faq: [
        { question: 'Kosten Besichtigung oder Angebot etwas?', answer: 'Nein. Die Besichtigung ist in den Provinzen Alicante und Valencia kostenlos und unverbindlich.' },
        { question: 'Wie lange dauert das Angebot?', answer: 'Entwurf und Festpreisangebot erstellen wir in weniger als zwei Wochen.' },
        { question: 'Ist eine Sanierung günstiger als ein Neubau?', answer: 'Bei intaktem Becken in der Regel ja, weil Aushub und Rohbau entfallen. Bei starken Schäden muss man es prüfen.' },
        { question: 'Welche laufenden Kosten hat ein Pool?', answer: 'Wasser, Strom für die Pumpe, Pflegemittel und Wartung. Sie hängen vor allem von Größe und Nutzung ab.' },
      ],
    },
  },
};

const fr: ServiceTexts = {
  home: 'Accueil',
  breadcrumbAria: 'Fil d’Ariane',
  quote: 'Demander un devis',
  call: 'Appeler',
  imageNote: 'Image d’illustration',
  faqHeading: 'Questions fréquentes',
  closing: {
    heading: 'Parlons de votre piscine',
    text: 'Nous visitons votre terrain gratuitement et sans engagement dans les provinces d’Alicante et de Valence. En moins de deux semaines, vous avez le projet et un devis ferme.',
    simulator: 'Voir une piscine sur une photo de votre jardin',
  },
  related: 'À lire aussi',
  pages: {
    construction: {
      meta: {
        title: 'Construction de piscine à Dénia, Espagne | Flipper Pool',
        description:
          'Piscines en béton sur mesure à Dénia, Jávea et Moraira par une entreprise familiale depuis 1991. Garantie 10 ans, devis ferme et visite gratuite.',
      },
      heading: 'Construction de piscine à Dénia',
      intro:
        'Nous sommes une entreprise familiale de Dénia et construisons des piscines en béton depuis 1991 : plus de mille à ce jour. Chacune est dessinée pour son terrain, réalisée en béton projeté et garantie 10 ans.',
      sections: [
        {
          heading: 'Construire en Espagne, expliqué dans votre langue',
          body: [
            'Faire construire une piscine à l’étranger soulève bien des questions : autorisation, délais, personne à appeler. Vous avez un interlocuteur unique de la première visite au premier bain, et nous nous adaptons à votre langue.',
            'Le prix est un devis ferme, fixé avant le début du chantier.',
          ],
        },
        {
          heading: 'À Dénia, chaque terrain est différent',
          body: [
            'On ne creuse pas dans le sable de Les Marines comme dans la roche de Les Rotes ou sur les pentes du Montgó. Le sol décide de la façon de creuser, de renforcer le bassin et de faire entrer les machines. C’est pourquoi nous venons d’abord le voir.',
          ],
          list: [
            { title: 'Près de la plage', text: 'Le sol est souvent sableux et l’eau peut se trouver à faible profondeur. Il faut le prévoir avant de creuser.' },
            { title: 'Terrain rocheux', text: 'Le terrassement demande plus de travail, mais la base est solide.' },
            { title: 'Terrain en pente', text: 'Le dénivelé peut devenir un atout, par exemple avec une piscine à débordement face à la vue.' },
          ],
        },
        {
          heading: 'Pourquoi le béton projeté',
          body: [
            'Le béton est projeté à haute pression sur une armature en acier. On obtient un bassin d’une seule pièce, sans joints, de toutes formes et dimensions.',
            'Nous ne posons pas de coques préfabriquées. Comme le bassin est construit sur place, c’est la piscine qui s’adapte au terrain, et non l’inverse.',
          ],
        },
        {
          heading: 'Notre façon de travailler',
          list: [
            { title: '1. Visite et conception', text: 'Nous voyons le terrain, écoutons vos envies et préparons les plans, un rendu 3D et un devis ferme.' },
            { title: '2. Terrassement et structure', text: 'Implantation, terrassement et ferraillage du bassin.' },
            { title: '3. Béton projeté', text: 'Nous projetons le béton sur l’armature.' },
            { title: '4. Revêtement et margelles', text: 'Émaux posés à la main et pierre naturelle sur le bord.' },
            { title: '5. Mise en service', text: 'Nous installons la filtration et l’éclairage, remplissons le bassin et équilibrons l’eau.' },
          ],
        },
        {
          heading: 'Aussi à Jávea, Moraira, Calpe et aux alentours',
          body: [
            'Nous sommes à Dénia et travaillons dans toute la province d’Alicante et dans celle de Valence : Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía et là où se trouve votre maison. La visite est gratuite partout dans les deux provinces.',
          ],
        },
      ],
      faq: [
        { question: 'Combien de temps dure la construction ?', answer: 'Une fois le contrat signé, nous réalisons le chantier en environ une semaine. Avant cela, la visite, le projet et le devis prennent moins de deux semaines. L’autorisation de la mairie est à part et son délai dépend de chaque commune.' },
        { question: 'Faut-il une autorisation pour construire une piscine à Dénia ?', answer: 'Oui, il faut l’autorisation de la mairie. Les règles, comme la distance aux limites du terrain, dépendent de la commune et de la parcelle : mieux vaut les vérifier avant d’arrêter le projet. Nous en parlons lors de la visite.' },
        { question: 'Quelle est la garantie ?', answer: 'Les piscines que nous construisons bénéficient d’une garantie de construction de 10 ans.' },
        { question: 'Puis-je choisir la forme et la taille ?', answer: 'Oui. Le bassin est fait sur mesure : rectangulaire, courbe, avec escalier maçonné, avec plage immergée ou à débordement, selon ce que permet le terrain.' },
      ],
    },
    renovation: {
      meta: {
        title: 'Rénovation de piscine, Costa Blanca | Flipper Pool',
        description:
          'Rénovation de piscines en béton à Dénia, Alicante et Valence : étanchéité, émaux, margelles et escaliers. Visite gratuite et devis ferme.',
      },
      heading: 'Rénovation de piscine sur la Costa Blanca',
      intro:
        'Il est rare de devoir démolir une vieille piscine en béton. Si le bassin est sain, on peut refaire l’étanchéité, changer les émaux et rénover le bord : elle paraîtra de nouveau neuve.',
      sections: [
        {
          heading: 'Vous avez acheté une maison avec une vieille piscine ?',
          body: [
            'C’est fréquent sur la Costa Blanca : la maison plaît, mais personne n’a touché à la piscine depuis des années. Faites-la examiner avant de la remplir et avant la saison des bains. En automne ou en hiver, les travaux ne vous privent d’aucune baignade.',
          ],
        },
        {
          heading: 'Les signes qui ne trompent pas',
          list: [
            { title: 'Elle perd de l’eau', text: 'Vous remettez plus d’eau que d’habitude, même sans chaleur ni vent.' },
            { title: 'Les émaux se décollent', text: 'Il en manque, les bords coupent sous le pied ou les joints sont usés.' },
            { title: 'Il y a des fissures', text: 'Elles peuvent toucher seulement le revêtement ou venir du bassin. Il faut les voir pour le savoir.' },
            { title: 'Le bord bouge', text: 'Des margelles descellées, cassées ou glissantes.' },
            { title: 'Entrer et sortir est difficile', text: 'Un escalier maçonné est plus confortable et plus sûr qu’une échelle métallique.' },
          ],
        },
        {
          heading: 'Fuite ou évaporation ? Le test du seau',
          body: [
            'Posez un seau d’eau sur une marche de la piscine, de sorte que l’eau soit au même niveau dedans et dehors. Marquez les deux niveaux et attendez 24 heures, sans baignade et pompe arrêtée.',
            'Si les deux baissent autant, c’est de l’évaporation. Si la piscine baisse nettement plus que le seau, il y a probablement une fuite.',
          ],
        },
        {
          heading: 'Ce que nous faisons',
          body: ['Toutes les piscines n’ont pas besoin de tout. Lors de la visite, nous vous disons ce qui est nécessaire et ce qui peut attendre.'],
          list: [
            { title: 'Étanchéité', text: 'Nous traitons l’intérieur du bassin pour qu’il ne perde plus d’eau.' },
            { title: 'Nouveaux émaux', text: 'Nous retirons l’ancien revêtement et posons le nouveau à la main.' },
            { title: 'Margelles en pierre', text: 'Nous remplaçons le bord par de la pierre naturelle.' },
            { title: 'Escaliers maçonnés', text: 'Nous construisons un escalier dans le bassin, revêtu comme le reste.' },
          ],
        },
      ],
      faq: [
        { question: 'Combien coûte la rénovation d’une piscine ?', answer: 'Cela dépend de la taille, de l’état du bassin et des finitions choisies. Nous venons voir la piscine gratuitement et vous remettons un devis ferme.' },
        { question: 'Faut-il vider la piscine ?', answer: 'Pour l’étanchéité ou les émaux, oui. Ne la videz pas vous-même sans nous consulter : s’il y a de l’eau dans le sol, un bassin vide peut s’abîmer.' },
        { question: 'Rénovez-vous des piscines construites par d’autres ?', answer: 'Oui. Il n’est pas nécessaire que nous l’ayons construite.' },
        { question: 'Puis-je envoyer des photos avant la visite ?', answer: 'Oui. Vous pouvez joindre jusqu’à cinq photos au formulaire de devis. Elles nous donnent une première idée des besoins de la piscine.' },
      ],
    },
    cost: {
      meta: {
        title: 'Combien coûte une piscine en Espagne ? | Flipper Pool',
        description:
          'Ce qui fait varier le prix d’une piscine en béton en Espagne : dimensions, terrain, type de bassin et finitions. Et comment comparer les devis.',
      },
      heading: 'Combien coûte une piscine en Espagne ?',
      intro:
        'Tout dépend de quatre choses : les dimensions, le terrain, le type de piscine et les finitions. Deux piscines de même taille peuvent avoir des prix très différents, c’est pourquoi nous ne donnons pas de prix sans avoir vu le terrain. Voici ce qui compte.',
      sections: [
        {
          heading: 'Ce qui influe le plus sur le prix',
          list: [
            { title: 'Dimensions et profondeur', text: 'Plus de mètres, c’est plus de terrassement, de béton et de revêtement. La profondeur compte autant que la longueur.' },
            { title: 'Terrain', text: 'La roche, la pente ou l’eau dans le sol compliquent le chantier.' },
            { title: 'Accès', text: 'Si les machines atteignent difficilement le jardin, le travail est plus lent.' },
            { title: 'Skimmer ou débordement', text: 'Une piscine à débordement demande une goulotte et un bac pour recueillir l’eau, elle coûte donc plus cher.' },
            { title: 'Finitions', text: 'Les émaux, la pierre du bord, l’escalier, la plage immergée et l’éclairage changent le total.' },
          ],
        },
        {
          heading: 'Dépenser moins sans perdre en qualité',
          list: [
            { title: 'Choisissez une forme simple', text: 'Un rectangle est plus facile à construire et à couvrir qu’une forme libre.' },
            { title: 'Pas plus profond que nécessaire', text: 'Si personne ne plonge, inutile de creuser autant. Vous consommerez aussi moins d’eau.' },
            { title: 'N’économisez pas sur le bassin', text: 'Les émaux se changent dans quelques années. La structure, non.' },
          ],
        },
        {
          heading: 'Que vérifier en comparant les devis',
          body: ['Le moins cher peut coûter cher s’il oublie des postes. Demandez que tout ceci soit écrit :'],
          list: [
            { title: 'Terre', text: 'Le terrassement et l’évacuation des déblais.' },
            { title: 'Structure', text: 'Le matériau du bassin et son renfort.' },
            { title: 'Finitions', text: 'Quels émaux et quelle pierre, pas seulement « revêtement ».' },
            { title: 'Équipement', text: 'Filtration, éclairage et mise en service.' },
            { title: 'Autorisation et garantie', text: 'Qui s’occupe de l’autorisation et combien d’années couvre la garantie.' },
          ],
        },
        {
          heading: 'De 970 000 pesetas à aujourd’hui',
          body: [
            'En 1991, nous annoncions dans le journal de Dénia une piscine en béton de 5 × 10 mètres à 970 000 pesetas. Les prix ont changé, pas notre façon de travailler : nous venons voir le terrain et remettons un devis ferme, et c’est ce que vous payez.',
          ],
        },
      ],
      faq: [
        { question: 'La visite ou le devis sont-ils payants ?', answer: 'Non. La visite est gratuite et sans engagement dans les provinces d’Alicante et de Valence.' },
        { question: 'Combien de temps faut-il pour le devis ?', answer: 'Nous préparons le projet et le devis ferme en moins de deux semaines.' },
        { question: 'Rénover coûte-t-il moins cher que construire ?', answer: 'Si le bassin est sain, en général oui, car vous économisez le terrassement et la structure. S’il est très abîmé, il faut l’évaluer.' },
        { question: 'Quels sont les frais d’une piscine par la suite ?', answer: 'L’eau, l’électricité de la pompe, les produits de traitement et l’entretien. Ils dépendent surtout de la taille et de l’usage.' },
      ],
    },
  },
};

export const SERVICES: Record<LocaleCode, ServiceTexts> = { es, en, de, fr };
