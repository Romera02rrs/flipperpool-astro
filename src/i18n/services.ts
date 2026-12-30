import type { LocaleCode } from './index';
import type { ServicePage } from './service-routes';

export interface Link {
  text: string;
  /** Otra página de la web o, si es de fuera, la dirección completa */
  to: ServicePage | 'simulator' | `https://${string}`;
}

interface Section {
  heading: string;
  body?: string[];
  list?: { title: string; text: string }[];
  link?: Link;
}

interface Page {
  meta: { title: string; description: string };
  heading: string;
  intro: string;
  sections: Section[];
  faq: { question: string; answer: string; link?: Link }[];
}

interface ServiceTexts {
  home: string;
  breadcrumbAria: string;
  quote: string;
  call: string;
  faqHeading: string;
  simulator: string;
  related: string;
  pages: Record<ServicePage, Page>;
}

const es: ServiceTexts = {
  home: 'Inicio',
  breadcrumbAria: 'Ruta de navegación',
  quote: 'Pedir presupuesto',
  call: 'Llamar',
  faqHeading: 'Preguntas frecuentes',
  simulator: 'Ver una piscina en una foto de tu jardín',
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
          heading: 'Qué lleva por dentro una piscina nuestra',
          body: ['Esto es lo que ponemos en un presupuesto normal, el de una piscina con skimmer. La tuya puede cambiar según el terreno y lo que elijas. Todo queda por escrito.'],
          list: [
            { title: 'Armadura', text: 'Dos capas de malla de acero en las paredes y en el suelo, y dos refuerzos de acero que dan la vuelta al vaso.' },
            { title: 'Hormigón', text: 'Gunitado con 400 kg de cemento por metro cúbico. Las paredes tienen entre 16 y 18 cm de grosor, y el suelo, 25.' },
            { title: 'Tuberías', text: 'De PVC de 10 atmósferas, metidas dentro del hormigón. Con skimmer, sumidero en el fondo, tres impulsiones y una toma para el limpiafondos.' },
            { title: 'Gresite', text: 'Fabricado en España, en piezas de 25 × 25 mm y en el color que elijas del catálogo. La escalera de obra va revestida igual.' },
            { title: 'Borde', text: 'De piedra natural o de imitación, como prefieras.' },
            { title: 'Depuración y luz', text: 'Filtro de arena y bomba en una caseta, cuadro eléctrico con programador y focos bajo el agua.' },
          ],
          link: { text: 'Qué incluye el presupuesto y qué va aparte', to: 'cost' },
        },
        {
          heading: 'Cómo trabajamos',
          list: [
            { title: '1. Visita y diseño', text: 'Vemos el terreno, escuchamos lo que quieres y preparamos planos, render y presupuesto cerrado.' },
            { title: '2. Excavación y estructura', text: 'Replanteo, movimiento de tierras y ferrallado del vaso.' },
            { title: '3. Gunitado', text: 'Proyectamos el hormigón sobre la armadura.' },
            { title: '4. Revestimiento y coronación', text: 'Gresite colocado a mano y borde de piedra natural o de imitación.' },
            { title: '5. Puesta en marcha', text: 'Instalamos la depuración y la iluminación y, con la piscina llena, equilibramos el agua.' },
          ],
        },
        {
          heading: 'También en Jávea, Moraira, Calpe y el resto de la zona',
          body: [
            'Estamos en Dénia, pero trabajamos en toda la provincia de Alicante y en la de Valencia: Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía y donde esté tu casa. La visita es gratis en cualquier punto de las dos provincias.',
          ],
          link: { text: '¿Ya tienes piscina? Mira cómo la reformamos', to: 'renovation' },
        },
      ],
      faq: [
        { question: '¿Cuánto se tarda en construir la piscina?', answer: 'Una vez contratada, hacemos la obra en alrededor de una semana. Antes hay que visitar el terreno y preparar el diseño y el presupuesto, que tardan menos de dos semanas. El permiso municipal va aparte y su plazo depende de cada ayuntamiento.' },
        { question: '¿Necesito permiso para hacer una piscina en Dénia?', answer: 'Sí, hace falta la autorización del ayuntamiento, y la pide el propietario, salvo que acordemos otra cosa. En Dénia, la ordenanza municipal exige 1,6 metros entre el agua y el linde si la piscina está a ras de suelo, y 3 metros en las partes que sobresalen. Algunas urbanizaciones tienen normas propias, así que conviene confirmarlo con el ayuntamiento antes de cerrar el diseño.', link: { text: 'Ordenanza municipal de la construcción de Dénia (PDF)', to: 'https://www.denia.es/docs/control_urb/00%20ordenanza%20construccion%20y%20urbanizacion.pdf' } },
        { question: '¿Qué garantía tiene?', answer: 'Las piscinas que construimos tienen 10 años de garantía de obra. La fontanería y la electricidad tienen su propia garantía, que va escrita en el presupuesto.' },
        { question: '¿Puedo elegir la forma y el tamaño?', answer: 'Sí. El vaso se hace a medida: rectangular, curvo, con escalera de obra, con playa o desbordante, según lo que permita el terreno. Para que te hagas una idea, las piscinas que presupuestamos suelen ir de 6 × 3 a 10 × 5 metros, con una profundidad de 1,10 a 1,80.', link: { text: 'Probar formas y tamaños en una foto de tu jardín', to: 'simulator' } },
        { question: '¿En qué se diferencia de una piscina de poliéster?', answer: 'La de poliéster llega hecha de fábrica: se coloca antes, pero solo en las formas y medidas del catálogo, y hay que poder llevarla entera hasta el jardín. La de obra se construye en tu terreno, así que eliges la forma y la profundidad, y el revestimiento se puede cambiar con los años.' },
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
            { title: 'Coronación de piedra', text: 'Cambiamos el borde por piedra natural o de imitación.' },
            { title: 'Escaleras de obra', text: 'Construimos una escalera dentro del vaso, revestida igual que el resto.' },
            { title: 'Vaso nuevo dentro del viejo', text: 'Si está muy dañado, a veces se puede hacer otro de hormigón armado por dentro, sin quitar el que hay.' },
          ],
          body: ['No todas las piscinas necesitan todo. En la visita te decimos qué hace falta y qué puede esperar.'],
        },
        {
          heading: '¿Has comprado una casa con piscina?',
          body: [
            'Es un caso muy habitual en la Costa Blanca: la casa gusta, pero la piscina lleva años sin tocarse. Lo mejor es revisarla antes de llenarla y de la temporada de baño. En otoño e invierno se trabaja sin quitarte días de piscina.',
          ],
          link: { text: 'Qué hace subir o bajar el precio', to: 'cost' },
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
        'Depende de cuatro cosas: las medidas, el terreno, el tipo de piscina y los acabados. Dos piscinas del mismo tamaño pueden costar muy distinto, por eso no damos un precio sin ver antes el sitio. Aquí te explicamos qué pesa en la cuenta y qué entra en nuestro presupuesto.',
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
          heading: 'Qué incluye nuestro presupuesto',
          body: ['Un presupuesto normal, el de una piscina con skimmer, lleva esto:'],
          list: [
            { title: 'El vaso', text: 'La estructura de hormigón gunitado con su armadura de acero, y la escalera de obra.' },
            { title: 'El circuito de agua', text: 'Las tuberías, el skimmer, el sumidero y las impulsiones.' },
            { title: 'Los acabados', text: 'El gresite y el borde que hayas elegido.' },
            { title: 'La instalación', text: 'La depuradora en su caseta y el cuadro eléctrico.' },
          ],
          link: { text: 'Qué lleva por dentro una piscina nuestra', to: 'construction' },
        },
        {
          heading: 'Qué va aparte',
          body: ['Si quieres que nos encarguemos de algo de esto, lo hablamos en la visita y lo ponemos por escrito.'],
          list: [
            { title: 'Tierras', text: 'La excavación, la retirada de lo que se saca y el relleno alrededor del vaso.' },
            { title: 'Agua y luz', text: 'Llevar el agua y la electricidad hasta la depuradora, y llenar la piscina.' },
            { title: 'Permiso', text: 'La autorización del ayuntamiento, que pide el propietario.' },
            { title: 'Muros a la vista', text: 'El acabado por fuera, si el vaso sobresale del terreno.' },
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
            { title: 'IVA', text: 'Si el total ya lo lleva o se suma después.' },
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
        { question: '¿Por qué no ponéis precios en la web?', answer: 'Porque una cifra suelta confunde más de lo que ayuda: dos piscinas iguales pueden costar distinto según el terreno. Preferimos verlo y darte un presupuesto cerrado, gratis y sin compromiso.' },
        { question: '¿Es más barato reformar que hacer una nueva?', answer: 'Si el vaso está sano, lo normal es que sí, porque te ahorras la excavación y la estructura. Si está muy dañado, hay que valorarlo.', link: { text: 'Cómo reformamos una piscina', to: 'renovation' } },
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
  faqHeading: 'Frequently asked questions',
  simulator: 'See a pool in a photo of your garden',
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
          heading: 'What goes into one of our pools',
          body: ['This is what a standard quote for a skimmer pool covers. Yours may change with the ground and your choices. Everything is put in writing.'],
          list: [
            { title: 'Steel reinforcement', text: 'Two layers of steel mesh in the walls and floor, plus two bands of steel that run right round the shell.' },
            { title: 'Concrete', text: 'Gunite with 400 kg of cement per cubic metre. The walls are 16 to 18 cm thick and the floor 25 cm.' },
            { title: 'Pipework', text: 'PVC rated for 10 atmospheres, set inside the concrete. It has a skimmer, a main drain, three inlets and a suction point for the pool cleaner.' },
            { title: 'Mosaic', text: 'Made in Spain, in 25 × 25 mm pieces and in the colour you choose from the catalogue. The built-in steps get the same finish.' },
            { title: 'Coping', text: 'Natural or reconstituted stone, whichever you prefer.' },
            { title: 'Filtration and lights', text: 'Sand filter and pump in a housing, electrical panel with timer, and underwater lights.' },
          ],
          link: { text: 'What the quote includes and what is separate', to: 'cost' },
        },
        {
          heading: 'How we work',
          list: [
            { title: '1. Visit and design', text: 'We see the plot, listen to what you want and prepare plans, a render and a fixed quote.' },
            { title: '2. Excavation and structure', text: 'Setting out, earthworks and steel reinforcement.' },
            { title: '3. Gunite', text: 'We spray the concrete onto the steel frame.' },
            { title: '4. Tiling and coping', text: 'Hand-laid glass mosaic, and coping in natural or reconstituted stone.' },
            { title: '5. Handover', text: 'We install filtration and lighting and, once the pool is full, balance the water.' },
          ],
        },
        {
          heading: 'Also in Jávea, Moraira, Calpe and nearby',
          body: [
            'We are based in Dénia and work throughout the provinces of Alicante and Valencia: Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía and wherever your home is. The visit is free anywhere in both provinces.',
          ],
          link: { text: 'Already have a pool? See how we renovate it', to: 'renovation' },
        },
      ],
      faq: [
        { question: 'How long does it take to build the pool?', answer: 'Once you hire us, we complete the works in around one week. Before that, the visit, design and quote take less than two weeks. The town hall permit is separate and its timing depends on each municipality.' },
        { question: 'Do I need a permit to build a pool in Dénia?', answer: 'Yes, you need authorisation from the town hall. The owner applies for it, unless we agree otherwise. In Dénia, the local building ordinance asks for 1.6 metres between the water and the plot boundary if the pool is level with the ground, and 3 metres for any part that stands above it. Some estates have their own rules, so confirm it with the town hall before settling the design.', link: { text: 'Dénia building ordinance (PDF, in Spanish)', to: 'https://www.denia.es/docs/control_urb/00%20ordenanza%20construccion%20y%20urbanizacion.pdf' } },
        { question: 'What warranty do I get?', answer: 'The pools we build come with a 10-year construction warranty. Plumbing and electrics have their own warranty, set out in the quote.' },
        { question: 'Can I choose the shape and size?', answer: 'Yes. The shell is made to measure: rectangular, curved, with built-in steps, a shallow beach area or an infinity edge, depending on what the plot allows. To give you an idea, the pools we quote for usually range from 6 × 3 to 10 × 5 metres, and from 1.10 to 1.80 metres deep.', link: { text: 'Try shapes and sizes on a photo of your garden', to: 'simulator' } },
        { question: 'How is it different from a fibreglass pool?', answer: 'A fibreglass pool arrives ready-made: it goes in sooner, but only in the shapes and sizes of the catalogue, and it has to reach the garden in one piece. A concrete pool is built on your plot, so you choose the shape and the depth, and the finish can be changed years later.' },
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
        'An old concrete pool rarely needs to be demolished. If the shell is sound, it can be waterproofed, retiled and given a new edge, and it will look new again. We look after you in your own language.',
      sections: [
        {
          heading: 'Bought a house with a tired pool?',
          body: [
            'It happens a lot on the Costa Blanca: you love the house, but nobody has touched the pool for years. Have it looked at before you fill it and before the swimming season starts. Work done in autumn or winter does not cost you any pool days.',
          ],
          link: { text: 'What makes the price go up or down', to: 'cost' },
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
            { title: 'Stone coping', text: 'We replace the edge with natural or reconstituted stone.' },
            { title: 'Built-in steps', text: 'We build steps inside the pool, finished like the rest.' },
            { title: 'A new shell inside the old one', text: 'If the shell is badly damaged, a new one in reinforced concrete can sometimes be built inside it.' },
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
        'It comes down to four things: size, ground, type of pool and finishes. Two pools of the same size can cost very different amounts, so we do not give a price without seeing the plot. Here is what makes the difference and what our quote includes. We look after you in your own language.',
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
          heading: 'What our quote includes',
          body: ['A standard quote for a skimmer pool covers:'],
          list: [
            { title: 'The shell', text: 'The gunite concrete structure with its steel reinforcement, and the built-in steps.' },
            { title: 'The water circuit', text: 'Pipework, skimmer, main drain and inlets.' },
            { title: 'The finishes', text: 'The mosaic and the coping you have chosen.' },
            { title: 'The equipment', text: 'The filter and pump in their housing, and the electrical panel.' },
          ],
          link: { text: 'What goes into one of our pools', to: 'construction' },
        },
        {
          heading: 'What is separate',
          body: ['If you would like us to take care of any of this, we discuss it during the visit and put it in writing.'],
          list: [
            { title: 'Earthworks', text: 'Excavation, taking the soil away and backfilling around the shell.' },
            { title: 'Water and power', text: 'Bringing water and electricity to the filter housing, and filling the pool.' },
            { title: 'Permit', text: 'The town hall authorisation, which the owner applies for.' },
            { title: 'Exposed walls', text: 'The outside finish, if the shell stands above the ground.' },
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
            { title: 'VAT (IVA)', text: 'Whether the total includes it or it is added afterwards.' },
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
        { question: 'Why are there no prices on the website?', answer: 'Because a single figure confuses more than it helps: two identical pools can cost different amounts depending on the ground. We prefer to see the plot and give you a fixed quote, free of charge and with no obligation.' },
        { question: 'Is renovating cheaper than building a new pool?', answer: 'If the shell is sound, it usually is, because you save the excavation and the structure. If it is badly damaged, it needs to be assessed.', link: { text: 'How we renovate a pool', to: 'renovation' } },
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
  faqHeading: 'Häufige Fragen',
  simulator: 'Einen Pool auf einem Foto Ihres Gartens ansehen',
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
          heading: 'Was in unseren Pools steckt',
          body: ['Das gehört zu einem üblichen Angebot für einen Skimmerpool. Je nach Boden und Ihren Wünschen kann Ihrer davon abweichen. Alles wird schriftlich festgehalten.'],
          list: [
            { title: 'Bewehrung', text: 'Zwei Lagen Stahlmatten in Wänden und Boden, dazu zwei Stahlverstärkungen rund um das Becken.' },
            { title: 'Beton', text: 'Spritzbeton mit 400 kg Zement pro Kubikmeter. Die Wände sind 16 bis 18 cm dick, der Boden 25 cm.' },
            { title: 'Rohrleitungen', text: 'PVC-Rohre für 10 Atmosphären Druck, im Beton eingebettet. Mit Skimmer, Bodenablauf, drei Einlaufdüsen und einem Anschluss für den Bodensauger.' },
            { title: 'Mosaik', text: 'In Spanien hergestellt, in Steinchen von 25 × 25 mm und in der Farbe, die Sie aus dem Katalog wählen. Die gemauerte Treppe wird genauso verkleidet.' },
            { title: 'Beckenrand', text: 'Natur- oder Kunststein, ganz wie Sie möchten.' },
            { title: 'Filteranlage und Licht', text: 'Sandfilter und Pumpe in einem Gehäuse, Schaltkasten mit Zeitschaltuhr und Unterwasserbeleuchtung.' },
          ],
          link: { text: 'Was im Angebot enthalten ist und was hinzukommt', to: 'cost' },
        },
        {
          heading: 'So arbeiten wir',
          list: [
            { title: '1. Besuch und Entwurf', text: 'Wir sehen uns das Grundstück an, hören zu und erstellen Pläne, Rendering und Festpreisangebot.' },
            { title: '2. Aushub und Rohbau', text: 'Absteckung, Erdarbeiten und Bewehrung des Beckens.' },
            { title: '3. Spritzbeton', text: 'Wir spritzen den Beton auf die Bewehrung.' },
            { title: '4. Verkleidung und Beckenrand', text: 'Handverlegtes Glasmosaik und ein Rand aus Natur- oder Kunststein.' },
            { title: '5. Übergabe', text: 'Wir installieren Filtertechnik und Beleuchtung. Ist das Becken gefüllt, stellen wir das Wasser ein.' },
          ],
        },
        {
          heading: 'Auch in Jávea, Moraira, Calpe und Umgebung',
          body: [
            'Wir sind in Dénia zu Hause und arbeiten in den gesamten Provinzen Alicante und Valencia: Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía und überall dort, wo Ihr Haus steht. Die Besichtigung ist in beiden Provinzen kostenlos.',
          ],
          link: { text: 'Sie haben schon einen Pool? So sanieren wir ihn', to: 'renovation' },
        },
      ],
      faq: [
        { question: 'Wie lange dauert der Bau?', answer: 'Nach der Beauftragung führen wir die Bauarbeiten in rund einer Woche aus. Besichtigung, Entwurf und Angebot dauern vorher weniger als zwei Wochen. Die Genehmigung der Gemeinde kommt hinzu, ihre Dauer ist von Ort zu Ort verschieden.' },
        { question: 'Brauche ich in Dénia eine Genehmigung für einen Pool?', answer: 'Ja, Sie brauchen die Genehmigung der Gemeinde. Der Eigentümer beantragt sie, sofern wir nichts anderes vereinbaren. In Dénia verlangt die Bauordnung der Gemeinde 1,6 Meter zwischen Wasser und Grundstücksgrenze, wenn der Pool ebenerdig liegt, und 3 Meter für alles, was über den Boden hinausragt. Manche Wohngebiete haben eigene Regeln. Klären Sie das deshalb mit der Gemeinde, bevor der Entwurf feststeht.', link: { text: 'Bauordnung der Gemeinde Dénia (PDF, auf Spanisch)', to: 'https://www.denia.es/docs/control_urb/00%20ordenanza%20construccion%20y%20urbanizacion.pdf' } },
        { question: 'Welche Garantie gibt es?', answer: 'Auf die von uns gebauten Pools gibt es 10 Jahre Garantie auf die Bauausführung. Für Rohrleitungen und Elektrik gilt eine eigene Garantie, die im Angebot steht.' },
        { question: 'Kann ich Form und Größe wählen?', answer: 'Ja. Das Becken wird nach Maß gebaut: rechteckig, geschwungen, mit gemauerter Treppe, mit Flachwasserbereich oder als Überlaufpool, je nachdem, was das Grundstück zulässt. Zur Orientierung: Die Pools, für die wir Angebote machen, messen meist zwischen 6 × 3 und 10 × 5 Metern und sind 1,10 bis 1,80 Meter tief.', link: { text: 'Formen und Größen auf einem Foto Ihres Gartens ausprobieren', to: 'simulator' } },
        { question: 'Was ist der Unterschied zu einem GFK-Pool?', answer: 'Ein GFK-Pool kommt fertig aus der Fabrik. Er ist schneller eingebaut, aber nur in den Formen und Größen des Katalogs, und er muss in einem Stück in den Garten gelangen. Ein Betonpool entsteht auf Ihrem Grundstück: Form und Tiefe bestimmen Sie, und die Verkleidung lässt sich Jahre später erneuern.' },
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
        'Ein alter Betonpool muss selten abgerissen werden. Ist das Becken intakt, lässt es sich abdichten, neu verkleiden und mit einem neuen Rand versehen. Danach sieht es wieder aus wie neu. Wir betreuen Sie in Ihrer Sprache.',
      sections: [
        {
          heading: 'Haus mit altem Pool gekauft?',
          body: [
            'An der Costa Blanca kommt das oft vor: Das Haus gefällt, aber am Pool wurde seit Jahren nichts gemacht. Lassen Sie ihn prüfen, bevor Sie ihn füllen und bevor die Badesaison beginnt. Bei Arbeiten im Herbst oder Winter verlieren Sie keine Badetage.',
          ],
          link: { text: 'Was den Preis beeinflusst', to: 'cost' },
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
            { title: 'Beckenrand aus Stein', text: 'Wir ersetzen den Rand durch Natur- oder Kunststein.' },
            { title: 'Gemauerte Treppen', text: 'Wir bauen eine Treppe in das Becken, verkleidet wie der Rest.' },
            { title: 'Neues Becken im alten', text: 'Ist das Becken stark beschädigt, lässt sich manchmal ein neues aus Stahlbeton hineinbauen.' },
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
        'Vier Dinge entscheiden: Größe, Boden, Bauart und Verkleidung. Zwei gleich große Pools können sehr unterschiedlich viel kosten. Deshalb nennen wir keinen Preis, ohne das Grundstück gesehen zu haben. Hier lesen Sie, worauf es ankommt und was unser Angebot enthält. Wir betreuen Sie in Ihrer Sprache.',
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
          heading: 'Was unser Angebot enthält',
          body: ['Zu einem üblichen Angebot für einen Skimmerpool gehören:'],
          list: [
            { title: 'Das Becken', text: 'Der Rohbau aus Spritzbeton mit Stahlbewehrung und die gemauerte Treppe.' },
            { title: 'Der Wasserkreislauf', text: 'Rohrleitungen, Skimmer, Bodenablauf und Einlaufdüsen.' },
            { title: 'Die Verkleidung', text: 'Das Mosaik und der Beckenrand, die Sie ausgesucht haben.' },
            { title: 'Die Technik', text: 'Filter und Pumpe in ihrem Gehäuse sowie der Schaltkasten.' },
          ],
          link: { text: 'Was in unseren Pools steckt', to: 'construction' },
        },
        {
          heading: 'Was hinzukommt',
          body: ['Wenn wir etwas davon übernehmen sollen, besprechen wir es bei der Besichtigung und halten es schriftlich fest.'],
          list: [
            { title: 'Erdarbeiten', text: 'Aushub, Abtransport der Erde und Verfüllen rund um das Becken.' },
            { title: 'Wasser und Strom', text: 'Die Leitungen bis zur Filteranlage und die Füllung des Pools.' },
            { title: 'Genehmigung', text: 'Die Genehmigung der Gemeinde, die der Eigentümer beantragt.' },
            { title: 'Sichtbare Wände', text: 'Der Außenputz, falls das Becken über den Boden hinausragt.' },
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
            { title: 'Mehrwertsteuer (IVA)', text: 'Ob sie im Gesamtpreis enthalten ist oder noch hinzukommt.' },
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
        { question: 'Warum stehen auf der Website keine Preise?', answer: 'Weil eine einzelne Zahl mehr verwirrt als hilft: Zwei gleiche Pools können je nach Boden unterschiedlich viel kosten. Wir sehen uns das Grundstück lieber an und machen Ihnen ein Festpreisangebot, kostenlos und unverbindlich.' },
        { question: 'Ist eine Sanierung günstiger als ein Neubau?', answer: 'Bei intaktem Becken in der Regel ja, weil Aushub und Rohbau entfallen. Bei starken Schäden muss man es prüfen.', link: { text: 'So sanieren wir einen Pool', to: 'renovation' } },
        { question: 'Welche laufenden Kosten hat ein Pool?', answer: 'Wasser, Strom für die Pumpe, Pflegemittel und Wartung. Sie hängen vor allem von Größe und Nutzung ab.' },
      ],
    },
  },
};

const fr: ServiceTexts = {
  home: 'Accueil',
  breadcrumbAria: 'Fil d’Ariane',
  quote: 'Demander un devis',
  call: 'Appeler\u00a0',
  faqHeading: 'Questions fréquentes',
  simulator: 'Voir une piscine sur une photo de votre jardin',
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
          heading: 'Ce que contient une de nos piscines',
          body: ['Voici ce que prévoit un devis courant pour une piscine à skimmer. La vôtre peut être différente selon le terrain et vos choix. Tout est mis par écrit.'],
          list: [
            { title: 'Armature', text: 'Deux nappes de treillis soudé dans les parois et le fond, et deux renforts en acier sur tout le pourtour du bassin.' },
            { title: 'Béton', text: 'Béton projeté dosé à 400 kg de ciment par mètre cube. Les parois font de 16 à 18 cm d’épaisseur et le fond, 25 cm.' },
            { title: 'Tuyauterie', text: 'En PVC prévu pour 10 atmosphères, noyée dans le béton. Avec un skimmer, une bonde de fond, trois refoulements et une prise balai.' },
            { title: 'Émaux', text: 'Fabriqués en Espagne, en carreaux de 25 × 25 mm et dans la couleur de votre choix. L’escalier maçonné reçoit le même revêtement.' },
            { title: 'Margelles', text: 'En pierre naturelle ou reconstituée, selon votre préférence.' },
            { title: 'Filtration et éclairage', text: 'Filtre à sable et pompe dans un coffret, tableau électrique avec programmateur et projecteurs immergés.' },
          ],
          link: { text: 'Ce que comprend le devis et ce qui est à part', to: 'cost' },
        },
        {
          heading: 'Notre façon de travailler',
          list: [
            { title: '1. Visite et conception', text: 'Nous voyons le terrain, écoutons vos envies et préparons les plans, un rendu 3D et un devis ferme.' },
            { title: '2. Terrassement et structure', text: 'Implantation, terrassement et ferraillage du bassin.' },
            { title: '3. Béton projeté', text: 'Nous projetons le béton sur l’armature.' },
            { title: '4. Revêtement et margelles', text: 'Émaux posés à la main et margelles en pierre naturelle ou reconstituée.' },
            { title: '5. Mise en service', text: 'Nous installons la filtration et l’éclairage puis, une fois le bassin rempli, équilibrons l’eau.' },
          ],
        },
        {
          heading: 'Aussi à Jávea, Moraira, Calpe et aux alentours',
          body: [
            'Nous sommes à Dénia et travaillons dans toute la province d’Alicante et dans celle de Valence : Jávea, Moraira, Calpe, Benissa, Ondara, Oliva, Gandía et là où se trouve votre maison. La visite est gratuite partout dans les deux provinces.',
          ],
          link: { text: 'Vous avez déjà une piscine ? Voyez comment nous la rénovons', to: 'renovation' },
        },
      ],
      faq: [
        { question: 'Combien de temps dure la construction ?', answer: 'Une fois le contrat signé, nous réalisons le chantier en environ une semaine. Avant cela, la visite, le projet et le devis prennent moins de deux semaines. L’autorisation de la mairie est à part et son délai dépend de chaque commune.' },
        { question: 'Faut-il une autorisation pour construire une piscine à Dénia ?', answer: 'Oui, il faut l’autorisation de la mairie. C’est le propriétaire qui la demande, sauf accord contraire. À Dénia, le règlement municipal exige 1,6 mètre entre l’eau et la limite du terrain si la piscine est au niveau du sol, et 3 mètres pour les parties qui dépassent. Certains lotissements ont leurs propres règles : mieux vaut les vérifier auprès de la mairie avant d’arrêter le projet.', link: { text: 'Règlement municipal de la construction de Dénia (PDF, en espagnol)', to: 'https://www.denia.es/docs/control_urb/00%20ordenanza%20construccion%20y%20urbanizacion.pdf' } },
        { question: 'Quelle est la garantie ?', answer: 'Les piscines que nous construisons bénéficient d’une garantie de construction de 10 ans. La plomberie et l’électricité ont leur propre garantie, précisée dans le devis.' },
        { question: 'Puis-je choisir la forme et la taille ?', answer: 'Oui. Le bassin est fait sur mesure : rectangulaire, courbe, avec escalier maçonné, avec plage immergée ou à débordement, selon ce que permet le terrain. Pour vous donner une idée, nos devis vont en général de 6 × 3 à 10 × 5 mètres, avec une profondeur de 1,10 à 1,80 mètre.', link: { text: 'Essayer des formes et des tailles sur une photo de votre jardin', to: 'simulator' } },
        { question: 'Quelle différence avec une piscine coque ?', answer: 'Une coque en polyester arrive toute faite : elle se pose plus vite, mais seulement dans les formes et les tailles du catalogue, et il faut pouvoir l’amener entière jusqu’au jardin. Une piscine en béton se construit sur votre terrain : vous choisissez la forme et la profondeur, et le revêtement peut être changé des années plus tard.' },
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
        'Il est rare de devoir démolir une vieille piscine en béton. Si le bassin est sain, on peut refaire l’étanchéité, changer les émaux et rénover le bord : elle paraîtra de nouveau neuve. Nous vous accompagnons dans votre langue.',
      sections: [
        {
          heading: 'Vous avez acheté une maison avec une vieille piscine ?',
          body: [
            'C’est fréquent sur la Costa Blanca : la maison plaît, mais personne n’a touché à la piscine depuis des années. Faites-la examiner avant de la remplir et avant la saison des bains. En automne ou en hiver, les travaux ne vous privent d’aucune baignade.',
          ],
          link: { text: 'Ce qui fait varier le prix', to: 'cost' },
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
            { title: 'Margelles en pierre', text: 'Nous remplaçons le bord par de la pierre naturelle ou reconstituée.' },
            { title: 'Escaliers maçonnés', text: 'Nous construisons un escalier dans le bassin, revêtu comme le reste.' },
            { title: 'Un bassin neuf dans l’ancien', text: 'Si le bassin est très abîmé, on peut parfois en construire un autre à l’intérieur, en béton armé.' },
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
        'Tout dépend de quatre choses : les dimensions, le terrain, le type de piscine et les finitions. Deux piscines de même taille peuvent avoir des prix très différents, c’est pourquoi nous ne donnons pas de prix sans avoir vu le terrain. Voici ce qui compte et ce que comprend notre devis. Nous vous accompagnons dans votre langue.',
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
          heading: 'Ce que comprend notre devis',
          body: ['Un devis courant pour une piscine à skimmer comprend :'],
          list: [
            { title: 'Le bassin', text: 'La structure en béton projeté avec son armature en acier, et l’escalier maçonné.' },
            { title: 'Le circuit d’eau', text: 'La tuyauterie, le skimmer, la bonde de fond et les refoulements.' },
            { title: 'Les finitions', text: 'Les émaux et les margelles que vous avez choisis.' },
            { title: 'L’équipement', text: 'Le filtre et la pompe dans leur coffret, et le tableau électrique.' },
          ],
          link: { text: 'Ce que contient une de nos piscines', to: 'construction' },
        },
        {
          heading: 'Ce qui est à part',
          body: ['Si vous souhaitez que nous nous chargions d’un de ces points, nous en parlons lors de la visite et le mettons par écrit.'],
          list: [
            { title: 'Terre', text: 'Le terrassement, l’évacuation des déblais et le remblai autour du bassin.' },
            { title: 'Eau et électricité', text: 'L’arrivée d’eau et de courant jusqu’à la filtration, et le remplissage du bassin.' },
            { title: 'Autorisation', text: 'Celle de la mairie, que demande le propriétaire.' },
            { title: 'Murs apparents', text: 'L’enduit extérieur, si le bassin dépasse du sol.' },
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
            { title: 'TVA (IVA)', text: 'Si le total la comprend ou si elle s’ajoute ensuite.' },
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
        { question: 'Pourquoi n’y a-t-il pas de prix sur le site ?', answer: 'Parce qu’un chiffre isolé embrouille plus qu’il n’aide : deux piscines identiques peuvent avoir un coût différent selon le terrain. Nous préférons le voir et vous remettre un devis ferme, gratuitement et sans engagement.' },
        { question: 'Rénover coûte-t-il moins cher que construire ?', answer: 'Si le bassin est sain, en général oui, car vous économisez le terrassement et la structure. S’il est très abîmé, il faut l’évaluer.', link: { text: 'Comment nous rénovons une piscine', to: 'renovation' } },
        { question: 'Quels sont les frais d’une piscine par la suite ?', answer: 'L’eau, l’électricité de la pompe, les produits de traitement et l’entretien. Ils dépendent surtout de la taille et de l’usage.' },
      ],
    },
  },
};

export const SERVICES: Record<LocaleCode, ServiceTexts> = { es, en, de, fr };
