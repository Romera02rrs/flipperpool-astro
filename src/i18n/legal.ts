import { BUSINESS as B } from '../business';
import type { LocaleCode } from './index';
import { CHAT_LEGAL_ID, type LegalDoc } from './legal-routes';

interface LegalSection {
  /** Para enlazar directamente al apartado */
  id?: string;
  heading: string;
  /** HTML propio, nunca de usuarios. */
  body: string[];
  list?: string[];
}
interface LegalTexts {
  updated: string;
  back: string;
  note: string;
  docs: Record<LegalDoc, { title: string; description: string; sections: LegalSection[] }>;
}

const mail = `<a href="mailto:${B.email}">${B.email}</a>`;
const tel = `<a href="${B.phoneHref}">${B.phone}</a>`;

export const LEGAL: Record<LocaleCode, LegalTexts> = {
  es: {
    updated: `Última actualización: 29 de diciembre de 2026`,
    back: `Volver a la web`,
    note: ``,
    docs: {
      notice: {
        title: `Aviso legal`,
        description: `Titular, condiciones de uso y datos de contacto de flipperpool.com.`,
        sections: [
          {
            heading: `Titular de la web`,
            body: [
              `Flipper Pool es el nombre comercial con el que opera el titular de este sitio web:`,
            ],
            list: [
              `<strong>Razón social:</strong> ${B.legalName}`,
              `<strong>NIF:</strong> ${B.taxId}`,
              `<strong>Domicilio:</strong> ${B.legalAddress}`,
              `<strong>Correo:</strong> ${mail}`,
              `<strong>Teléfono:</strong> ${tel}`,
            ],
          },
          {
            heading: `Uso de la web`,
            body: [
              `Esta web informa sobre nuestros servicios de construcción, reforma y mantenimiento de piscinas y permite pedir presupuesto. Quien la visita se compromete a usarla de forma lícita y a dar datos veraces en el formulario.`,
              `La información es orientativa. Solo el presupuesto que entreguemos por escrito nos vincula.`,
            ],
          },
          {
            id: CHAT_LEGAL_ID,
            heading: `Chat con inteligencia artificial`,
            body: [
              `Responde un asistente automático, no una persona, y puede equivocarse. Lo que diga es orientativo: no es un presupuesto ni nos compromete.`,
              `<strong>Las conversaciones se almacenan.</strong> Guardamos todo lo que se escribe en el chat para atender las solicitudes y revisar cómo funciona el asistente. Se borran de la web a los 90 días y conservamos copia por correo electrónico. Más detalles en la <a href="/privacidad/">política de privacidad</a>.`,
              `<strong>No está permitido dar información sensible al chat</strong>, ni tuya ni de otras personas: documentos de identidad, datos bancarios o de tarjetas, contraseñas, datos de salud, ideología, religión u orientación sexual, entre otros. Para pedir presupuesto basta con tu nombre, un correo o teléfono, las medidas y la dirección. Si has escrito algo sensible por error, avísanos en ${mail} y lo borraremos.`,
            ],
          },
          {
            heading: `Imágenes y reseñas`,
            body: [
              `Las fotografías de piscinas y el vídeo de portada son ilustrativos y no muestran obras propias, salvo que se indique.`,
              `Las opiniones son una selección de reseñas publicadas en nuestra ficha de Google, resumidas y, en su caso, traducidas. No comprobamos si quienes las escriben han contratado nuestros servicios. Los textos completos pueden leerse en Google.`,
            ],
          },
          {
            heading: `Propiedad intelectual`,
            body: [
              `Los textos, el logotipo y el diseño pertenecen al titular o se usan con autorización. No pueden reproducirse con fines comerciales sin permiso.`,
            ],
          },
          {
            heading: `Enlaces y responsabilidad`,
            body: [
              `No respondemos del contenido de webs de terceros a las que enlazamos. Procuramos que esta web esté disponible y actualizada, aunque puede haber interrupciones o errores; si encuentras alguno, avísanos.`,
            ],
          },
          {
            heading: `Ley aplicable`,
            body: [
              `Se aplica la legislación española. Si eres consumidor, conservas los derechos y los tribunales que te reconozca la ley de tu lugar de residencia.`,
            ],
          },
        ],
      },
      privacy: {
        title: `Política de privacidad`,
        description: `Qué datos personales trata Flipper Pool, para qué y cómo ejercer tus derechos.`,
        sections: [
          {
            heading: `Responsable`,
            body: [
              `El responsable del tratamiento de tus datos es:`,
            ],
            list: [
              `<strong>Razón social:</strong> ${B.legalName}`,
              `<strong>NIF:</strong> ${B.taxId}`,
              `<strong>Domicilio:</strong> ${B.legalAddress}`,
              `<strong>Correo:</strong> ${mail}`,
              `<strong>Teléfono:</strong> ${tel}`,
            ],
          },
          {
            heading: `Qué datos tratamos y para qué`,
            body: [
              `Cuando envías el formulario recibimos tu nombre, teléfono, correo, provincia, municipio, idioma y mensaje. Los usamos solo para responderte, concertar la visita y preparar el presupuesto. Si nos llamas o escribes, tratamos los datos que nos facilites con el mismo fin.`,
              `En el formulario también puedes, si quieres, añadir fotos del terreno y decirnos cómo nos has conocido. Las fotos nos ayudan a preparar el presupuesto: las reducimos en tu dispositivo, les quitamos los datos ocultos, como la ubicación, y nos llegan por correo electrónico sin guardarse en la web. Procura que no salgan personas en ellas. Cómo nos has conocido lo usamos solo para saber qué medios nos traen clientes.`,
              `Si aceptas las cookies de medición o publicidad, también se tratan datos de navegación. Lo explicamos en la <a href="/cookies/">política de cookies</a>.`,
              `No tomamos decisiones automatizadas ni elaboramos perfiles con los datos del formulario.`,
              `Si pides presupuesto desde el simulador de piscinas, recibimos tu nombre, teléfono, municipio, provincia, idioma, el correo, el tamaño y el mensaje si los pones, la piscina que has diseñado y la imagen de tu jardín. La foto se queda en tu dispositivo hasta que pulsas «Enviar», y le quitamos los datos ocultos, como la ubicación. La web no la guarda: nos llega por correo electrónico. Procura que no salgan personas en ella.`,
              `El chat de la web lo atiende una inteligencia artificial. Guardamos la conversación y los datos que dejes en ella (nombre, correo, teléfono, medidas y dirección) para responderte, preparar el presupuesto y revisar que el asistente funciona bien. Para limitar el uso, contamos los mensajes por dirección IP y borramos ese recuento en uno o dos días. No escribas en el chat datos sensibles ni de otras personas.`,
            ],
          },
          {
            heading: `Base legal`,
            body: [
              `Para las solicitudes, aplicar medidas precontractuales a petición tuya (art. 6.1.b del RGPD). Para las cookies opcionales, tu consentimiento (art. 6.1.a), que puedes retirar cuando quieras.`,
              `Los campos del formulario son necesarios para atenderte, salvo los marcados como opcionales; sin ellos no podemos preparar el presupuesto. Para saber cómo nos has conocido, nuestro interés legítimo en valorar qué medios funcionan (art. 6.1.f), al que puedes oponerte escribiéndonos.`,
              `Para el chat, aplicar medidas precontractuales a petición tuya (art. 6.1.b) y nuestro interés legítimo en comprobar que el asistente funciona bien y evitar abusos (art. 6.1.f), al que puedes oponerte escribiéndonos. Si prefieres no usarlo, tienes el formulario y el teléfono.`,
            ],
          },
          {
            heading: `Cuánto tiempo los guardamos`,
            body: [
              `El necesario para atender tu solicitud. Si contratas, mientras dure la relación y los plazos que exija la ley. Después se eliminan.`,
              `Las conversaciones del chat se borran de la web a los 90 días. Las copias recibidas por correo siguen el criterio anterior.`,
            ],
          },
          {
            heading: `Quién puede acceder`,
            body: [
              `No vendemos tus datos. Acceden a ellos los proveedores que hacen funcionar la web y el correo: Cloudflare (alojamiento), Google (correo electrónico y, solo si lo aceptas, medición y publicidad) y el profesional que mantiene la web, que recibe copia de las solicitudes. También las autoridades, cuando la ley obligue.`,
              `Cloudflare y Google pueden tratar datos fuera del Espacio Económico Europeo, con las garantías del Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo.`,
              `Si usas el chat, tus mensajes se envían al proveedor de inteligencia artificial que genera las respuestas. Antes ocultamos los correos y teléfonos que detectamos; el resto de lo que escribas, como tu nombre o la dirección, sí se envía. El profesional que mantiene la web recibe copia de las conversaciones.`,
            ],
          },
          {
            heading: `Tus derechos`,
            body: [
              `Puedes pedir el acceso, la rectificación, la supresión, la limitación o la portabilidad de tus datos, y oponerte a su tratamiento, escribiendo a ${mail}. Podemos pedirte que acredites tu identidad si hay dudas.`,
              `Si crees que no hemos respetado tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos: <a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>.`,
            ],
          },
        ],
      },
      cookies: {
        title: `Política de cookies`,
        description: `Cookies que usa flipperpool.com y cómo aceptarlas, rechazarlas o cambiarlas.`,
        sections: [
          {
            heading: `Qué son`,
            body: [
              `Las cookies son pequeños archivos que una web guarda en tu dispositivo. También usamos el almacenamiento local del navegador, que funciona de forma parecida.`,
            ],
          },
          {
            heading: `Cuáles usamos`,
            body: [
              `Las opcionales no se cargan hasta que las aceptas.`,
              `<table><thead><tr><th>Nombre</th><th>De quién</th><th>Para qué</th><th>Duración</th></tr></thead><tbody><tr><td>fp_consent</td><td>Propia (almacenamiento local)</td><td>Necesaria: recordar tu elección</td><td>12 meses</td></tr><tr><td>fp_chat</td><td>Propia (almacenamiento de sesión)</td><td>Necesaria si usas el chat: mantener la conversación abierta</td><td>Hasta cerrar la pestaña</td></tr><tr><td>_ga, _ga_66DVYC9C4M</td><td>Google Analytics</td><td>Medición: contar visitas y ver cómo se usa la web</td><td>Hasta 2 años</td></tr><tr><td>_gcl_au</td><td>Google Ads</td><td>Publicidad: medir si un anuncio genera contactos</td><td>90 días</td></tr><tr><td>_gcl_ls</td><td>Google Ads (almacenamiento local)</td><td>Publicidad: guardar el origen del anuncio</td><td>Hasta que lo borres</td></tr></tbody></table>`,
              `Si aceptas solo una de las dos categorías, los servicios de Google de la otra pueden recibir señales sin cookies.`,
            ],
          },
          {
            heading: `Cambiar o retirar tu elección`,
            body: [
              `Puedes hacerlo cuando quieras: <button type="button" data-cookie-settings>Configurar cookies</button>. Al retirar el permiso borramos las cookies opcionales de este sitio. También puedes borrarlas desde tu navegador.`,
            ],
          },
          {
            heading: `Más información`,
            body: [
              `Google explica cómo trata estos datos en su <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">página para sitios asociados</a>. El resto está en nuestra <a href="/privacidad/">política de privacidad</a>.`,
            ],
          },
        ],
      },
    },
  },
  en: {
    updated: `Last updated: 29 December 2026`,
    back: `Back to the website`,
    note: `This is a translation. If there is any discrepancy, the Spanish version prevails.`,
    docs: {
      notice: {
        title: `Legal notice`,
        description: `Owner, terms of use and contact details of flipperpool.com.`,
        sections: [
          {
            heading: `Website owner`,
            body: [
              `Flipper Pool is the trade name used by the owner of this website:`,
            ],
            list: [
              `<strong>Company name:</strong> ${B.legalName}`,
              `<strong>Tax ID (NIF):</strong> ${B.taxId}`,
              `<strong>Registered address:</strong> ${B.legalAddress}`,
              `<strong>Email:</strong> ${mail}`,
              `<strong>Phone:</strong> ${tel}`,
            ],
          },
          {
            heading: `Using this website`,
            body: [
              `This website describes our pool construction, renovation and maintenance services and lets you request a quote. Visitors agree to use it lawfully and to provide accurate details in the form.`,
              `The information is for guidance only. We are bound only by the quote we give you in writing.`,
            ],
          },
          {
            id: CHAT_LEGAL_ID,
            heading: `Artificial intelligence chat`,
            body: [
              `Replies come from an automated assistant, not a person, and it can make mistakes. What it says is for guidance only: it is not a quote and does not bind us.`,
              `<strong>Conversations are stored.</strong> We keep everything written in the chat to handle requests and review how the assistant works. It is deleted from the website after 90 days and we keep a copy by email. More details in the <a href="/en/privacy/">privacy policy</a>.`,
              `<strong>Sharing sensitive information in the chat is not allowed</strong>, whether yours or anyone else’s: identity documents, bank or card details, passwords, health data, political views, religion or sexual orientation, among others. To request a quote, your name, an email or phone number, the size and the address are enough. If you have written something sensitive by mistake, tell us at ${mail} and we will delete it.`,
            ],
          },
          {
            heading: `Images and reviews`,
            body: [
              `The pool photographs and the opening video are illustrative and do not show our own projects unless stated.`,
              `The opinions are a selection of reviews published on our Google profile, summarised and, where applicable, translated. We do not check whether their authors have hired us. The full texts can be read on Google.`,
            ],
          },
          {
            heading: `Intellectual property`,
            body: [
              `The texts, logo and design belong to the owner or are used with permission. They may not be reproduced commercially without authorisation.`,
            ],
          },
          {
            heading: `Links and liability`,
            body: [
              `We are not responsible for the content of third-party websites we link to. We try to keep this website available and up to date, but interruptions or errors may occur; if you find one, please tell us.`,
            ],
          },
          {
            heading: `Applicable law`,
            body: [
              `Spanish law applies. If you are a consumer, you keep the rights and the courts granted to you by the law of your place of residence.`,
            ],
          },
        ],
      },
      privacy: {
        title: `Privacy policy`,
        description: `What personal data Flipper Pool processes, why, and how to exercise your rights.`,
        sections: [
          {
            heading: `Controller`,
            body: [
              `The controller of your data is:`,
            ],
            list: [
              `<strong>Company name:</strong> ${B.legalName}`,
              `<strong>Tax ID (NIF):</strong> ${B.taxId}`,
              `<strong>Registered address:</strong> ${B.legalAddress}`,
              `<strong>Email:</strong> ${mail}`,
              `<strong>Phone:</strong> ${tel}`,
            ],
          },
          {
            heading: `What data we process and why`,
            body: [
              `When you send the form we receive your name, phone, email, province, town, language and message. We use them only to reply, arrange the visit and prepare the quote. If you call or write to us, we process the details you give us for the same purpose.`,
              `In the form you can also, if you wish, add photos of the plot and tell us how you heard about us. The photos help us prepare the quote: we shrink them on your device, strip their hidden data, such as the location, and receive them by email without storing them on the website. Please try not to include people in them. We use how you heard about us only to learn which channels bring us clients.`,
              `If you accept measurement or advertising cookies, browsing data is also processed. See the <a href="/en/cookies/">cookie policy</a>.`,
              `We make no automated decisions and build no profiles with the form data.`,
              `If you request a quote from the pool simulator, we receive your name, phone, town, province, language, your email, the size and your message if you give them, the pool you designed and the picture of your garden. The photo stays on your device until you press “Send”, and we strip its hidden data, such as the location. The website does not store it: it reaches us by email. Please try not to include people in it.`,
              `The website chat is handled by artificial intelligence. We store the conversation and the details you leave in it (name, email, phone, size and address) to reply, prepare the quote and check that the assistant works properly. To limit use, we count messages per IP address and delete that count within one or two days. Please do not share sensitive data or other people’s data in the chat.`,
            ],
          },
          {
            heading: `Legal basis`,
            body: [
              `For requests, taking steps at your request before a contract (Art. 6(1)(b) GDPR). For optional cookies, your consent (Art. 6(1)(a)), which you can withdraw at any time.`,
              `The form fields are needed to help you, except those marked as optional; without them we cannot prepare the quote. For how you heard about us, our legitimate interest in assessing which channels work (Art. 6(1)(f)), to which you can object by writing to us.`,
              `For the chat, taking steps at your request before a contract (Art. 6(1)(b)) and our legitimate interest in checking that the assistant works properly and preventing misuse (Art. 6(1)(f)), to which you can object by writing to us. If you prefer not to use it, the form and the phone are available.`,
            ],
          },
          {
            heading: `How long we keep it`,
            body: [
              `As long as needed to handle your request. If you hire us, for the duration of the relationship and the periods required by law. It is then deleted.`,
              `Chat conversations are deleted from the website after 90 days. Copies received by email follow the rule above.`,
            ],
          },
          {
            heading: `Who has access`,
            body: [
              `We do not sell your data. It is accessed by the providers that run the website and email: Cloudflare (hosting), Google (email and, only if you accept, measurement and advertising) and the professional who maintains the website, who receives a copy of requests. Authorities may also have access where the law requires it.`,
              `Cloudflare and Google may process data outside the European Economic Area under the EU-US Data Privacy Framework or standard contractual clauses.`,
              `If you use the chat, your messages are sent to the artificial intelligence provider that generates the replies. Before that we hide the email addresses and phone numbers we detect; everything else you write, such as your name or address, is sent. The professional who maintains the website receives a copy of the conversations.`,
            ],
          },
          {
            heading: `Your rights`,
            body: [
              `You can request access, rectification, erasure, restriction or portability of your data, and object to its processing, by writing to ${mail}. We may ask you to prove your identity if there is any doubt.`,
              `If you believe we have not respected your rights, you can complain to the Spanish Data Protection Agency: <a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>.`,
            ],
          },
        ],
      },
      cookies: {
        title: `Cookie policy`,
        description: `Cookies used by flipperpool.com and how to accept, reject or change them.`,
        sections: [
          {
            heading: `What they are`,
            body: [
              `Cookies are small files a website stores on your device. We also use the browser’s local storage, which works in a similar way.`,
            ],
          },
          {
            heading: `Which ones we use`,
            body: [
              `Optional ones are not loaded until you accept them.`,
              `<table><thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th></tr></thead><tbody><tr><td>fp_consent</td><td>Ours (local storage)</td><td>Necessary: remembering your choice</td><td>12 months</td></tr><tr><td>fp_chat</td><td>Ours (session storage)</td><td>Necessary if you use the chat: keeping the conversation open</td><td>Until you close the tab</td></tr><tr><td>_ga, _ga_66DVYC9C4M</td><td>Google Analytics</td><td>Measurement: counting visits and seeing how the site is used</td><td>Up to 2 years</td></tr><tr><td>_gcl_au</td><td>Google Ads</td><td>Advertising: measuring whether an ad leads to enquiries</td><td>90 days</td></tr><tr><td>_gcl_ls</td><td>Google Ads (local storage)</td><td>Advertising: storing the source of the ad</td><td>Until you delete it</td></tr></tbody></table>`,
              `If you accept only one of the two categories, Google services in the other may receive cookieless signals.`,
            ],
          },
          {
            heading: `Changing or withdrawing your choice`,
            body: [
              `You can do so at any time: <button type="button" data-cookie-settings>Cookie settings</button>. When you withdraw permission we delete this site’s optional cookies. You can also delete them in your browser.`,
            ],
          },
          {
            heading: `More information`,
            body: [
              `Google explains how it handles this data on its <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">partner sites page</a>. Everything else is in our <a href="/en/privacy/">privacy policy</a>.`,
            ],
          },
        ],
      },
    },
  },
  de: {
    updated: `Letzte Aktualisierung: 29. Dezember 2026`,
    back: `Zurück zur Website`,
    note: `Dies ist eine Übersetzung. Bei Abweichungen gilt die spanische Fassung.`,
    docs: {
      notice: {
        title: `Impressum`,
        description: `Inhaber, Nutzungsbedingungen und Kontaktdaten von flipperpool.com.`,
        sections: [
          {
            heading: `Inhaber der Website`,
            body: [
              `Flipper Pool ist der Handelsname des Inhabers dieser Website:`,
            ],
            list: [
              `<strong>Firma:</strong> ${B.legalName}`,
              `<strong>Steuernummer (NIF):</strong> ${B.taxId}`,
              `<strong>Sitz:</strong> ${B.legalAddress}`,
              `<strong>E-Mail:</strong> ${mail}`,
              `<strong>Telefon:</strong> ${tel}`,
            ],
          },
          {
            heading: `Nutzung der Website`,
            body: [
              `Diese Website informiert über unsere Leistungen in Poolbau, Sanierung und Wartung und ermöglicht es, ein Angebot anzufordern. Besucher verpflichten sich, sie rechtmäßig zu nutzen und im Formular korrekte Angaben zu machen.`,
              `Die Informationen dienen der Orientierung. Verbindlich ist nur unser schriftliches Angebot.`,
            ],
          },
          {
            id: CHAT_LEGAL_ID,
            heading: `Chat mit künstlicher Intelligenz`,
            body: [
              `Es antwortet ein automatischer Assistent, keine Person, und er kann sich irren. Seine Aussagen dienen nur der Orientierung: Sie sind kein Angebot und binden uns nicht.`,
              `<strong>Die Gespräche werden gespeichert.</strong> Wir bewahren alles auf, was im Chat geschrieben wird, um Anfragen zu bearbeiten und die Funktion des Assistenten zu prüfen. Auf der Website wird es nach 90 Tagen gelöscht, eine Kopie behalten wir per E-Mail. Mehr dazu in der <a href="/de/datenschutz/">Datenschutzerklärung</a>.`,
              `<strong>Es ist nicht erlaubt, im Chat sensible Informationen anzugeben</strong>, weder eigene noch die anderer Personen: unter anderem Ausweisdokumente, Bank- oder Kartendaten, Passwörter, Gesundheitsdaten, politische Ansichten, Religion oder sexuelle Orientierung. Für ein Angebot genügen Name, E-Mail oder Telefon, Maße und Adresse. Haben Sie versehentlich etwas Sensibles geschrieben, melden Sie sich unter ${mail}, und wir löschen es.`,
            ],
          },
          {
            heading: `Bilder und Bewertungen`,
            body: [
              `Die Poolfotos und das Titelvideo dienen der Illustration und zeigen keine eigenen Projekte, sofern nicht anders angegeben.`,
              `Die Meinungen sind eine Auswahl von Bewertungen aus unserem Google-Profil, gekürzt und gegebenenfalls übersetzt. Wir prüfen nicht, ob die Verfasser uns beauftragt haben. Die vollständigen Texte sind bei Google zu lesen.`,
            ],
          },
          {
            heading: `Geistiges Eigentum`,
            body: [
              `Texte, Logo und Gestaltung gehören dem Inhaber oder werden mit Erlaubnis verwendet. Eine gewerbliche Wiedergabe ohne Genehmigung ist nicht gestattet.`,
            ],
          },
          {
            heading: `Links und Haftung`,
            body: [
              `Für Inhalte verlinkter Websites Dritter sind wir nicht verantwortlich. Wir bemühen uns, diese Website verfügbar und aktuell zu halten; Unterbrechungen oder Fehler sind dennoch möglich. Bitte weisen Sie uns darauf hin.`,
            ],
          },
          {
            heading: `Anwendbares Recht`,
            body: [
              `Es gilt spanisches Recht. Als Verbraucher behalten Sie die Rechte und Gerichtsstände, die Ihnen das Recht Ihres Wohnsitzes einräumt.`,
            ],
          },
        ],
      },
      privacy: {
        title: `Datenschutzerklärung`,
        description: `Welche personenbezogenen Daten Flipper Pool verarbeitet, wozu, und welche Rechte Sie haben.`,
        sections: [
          {
            heading: `Verantwortlicher`,
            body: [
              `Verantwortlich für die Verarbeitung Ihrer Daten ist:`,
            ],
            list: [
              `<strong>Firma:</strong> ${B.legalName}`,
              `<strong>Steuernummer (NIF):</strong> ${B.taxId}`,
              `<strong>Sitz:</strong> ${B.legalAddress}`,
              `<strong>E-Mail:</strong> ${mail}`,
              `<strong>Telefon:</strong> ${tel}`,
            ],
          },
          {
            heading: `Welche Daten wir verarbeiten und wozu`,
            body: [
              `Wenn Sie das Formular senden, erhalten wir Name, Telefon, E-Mail, Provinz, Gemeinde, Sprache und Nachricht. Wir verwenden sie nur, um Ihnen zu antworten, den Besuch zu vereinbaren und das Angebot zu erstellen. Wenn Sie anrufen oder schreiben, verarbeiten wir Ihre Angaben zum selben Zweck.`,
              `Im Formular können Sie außerdem freiwillig Fotos vom Grundstück hinzufügen und angeben, wie Sie von uns erfahren haben. Die Fotos helfen uns bei der Angebotserstellung: Wir verkleinern sie auf Ihrem Gerät, entfernen verborgene Daten wie den Standort und erhalten sie per E-Mail, ohne sie auf der Website zu speichern. Bitte achten Sie darauf, dass keine Personen zu sehen sind. Wie Sie von uns erfahren haben, nutzen wir nur, um zu wissen, über welche Wege Kunden zu uns kommen.`,
              `Wenn Sie Mess- oder Werbe-Cookies akzeptieren, werden auch Nutzungsdaten verarbeitet. Siehe <a href="/de/cookies/">Cookie-Richtlinie</a>.`,
              `Mit den Formulardaten treffen wir keine automatisierten Entscheidungen und erstellen keine Profile.`,
              `Wenn Sie über den Pool-Simulator ein Angebot anfordern, erhalten wir Name, Telefon, Gemeinde, Provinz, Sprache, gegebenenfalls Ihre E-Mail, die Größe und Ihre Nachricht, den gestalteten Pool und das Bild Ihres Gartens. Das Foto bleibt auf Ihrem Gerät, bis Sie auf „Senden“ tippen; verborgene Daten wie der Standort werden entfernt. Die Website speichert es nicht: Es erreicht uns per E-Mail. Bitte achten Sie darauf, dass keine Personen zu sehen sind.`,
              `Den Chat der Website beantwortet eine künstliche Intelligenz. Wir speichern das Gespräch und die Angaben, die Sie dort machen (Name, E-Mail, Telefon, Maße und Adresse), um Ihnen zu antworten, das Angebot zu erstellen und die Funktion des Assistenten zu prüfen. Um die Nutzung zu begrenzen, zählen wir Nachrichten pro IP-Adresse und löschen diese Zählung nach ein bis zwei Tagen. Bitte geben Sie im Chat keine sensiblen Daten und keine Daten anderer Personen ein.`,
            ],
          },
          {
            heading: `Rechtsgrundlage`,
            body: [
              `Bei Anfragen vorvertragliche Maßnahmen auf Ihren Wunsch (Art. 6 Abs. 1 lit. b DSGVO). Bei optionalen Cookies Ihre Einwilligung (Art. 6 Abs. 1 lit. a), die Sie jederzeit widerrufen können.`,
              `Die Formularfelder sind nötig, um Ihnen zu helfen, außer den als optional gekennzeichneten; ohne sie können wir kein Angebot erstellen. Für die Angabe, wie Sie von uns erfahren haben: unser berechtigtes Interesse, die Wirkung unserer Werbewege einzuschätzen (Art. 6 Abs. 1 lit. f), dem Sie per Nachricht an uns widersprechen können.`,
              `Für den Chat: vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b) und unser berechtigtes Interesse, die Funktion des Assistenten zu prüfen und Missbrauch zu verhindern (Art. 6 Abs. 1 lit. f), dem Sie per Nachricht an uns widersprechen können. Wenn Sie ihn nicht nutzen möchten, stehen Formular und Telefon zur Verfügung.`,
            ],
          },
          {
            heading: `Speicherdauer`,
            body: [
              `So lange, wie es für Ihre Anfrage nötig ist. Bei Beauftragung für die Dauer der Geschäftsbeziehung und die gesetzlichen Fristen. Danach werden die Daten gelöscht.`,
              `Chatgespräche werden nach 90 Tagen von der Website gelöscht. Für per E-Mail erhaltene Kopien gilt die obige Regel.`,
            ],
          },
          {
            heading: `Wer Zugriff hat`,
            body: [
              `Wir verkaufen Ihre Daten nicht. Zugriff haben die Anbieter, die Website und E-Mail betreiben: Cloudflare (Hosting), Google (E-Mail und, nur mit Ihrer Einwilligung, Messung und Werbung) sowie die Fachperson, die die Website betreut und eine Kopie der Anfragen erhält. Außerdem Behörden, soweit gesetzlich vorgeschrieben.`,
              `Cloudflare und Google können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, auf Grundlage des EU-US-Datenschutzrahmens oder von Standardvertragsklauseln.`,
              `Wenn Sie den Chat nutzen, werden Ihre Nachrichten an den Anbieter der künstlichen Intelligenz gesendet, der die Antworten erzeugt. Zuvor verbergen wir erkannte E-Mail-Adressen und Telefonnummern; alles andere, etwa Name oder Adresse, wird übermittelt. Die Fachperson, die die Website betreut, erhält eine Kopie der Gespräche.`,
            ],
          },
          {
            heading: `Ihre Rechte`,
            body: [
              `Sie können Auskunft, Berichtigung, Löschung, Einschränkung oder Übertragung Ihrer Daten verlangen und der Verarbeitung widersprechen: ${mail}. Bei Zweifeln können wir einen Identitätsnachweis verlangen.`,
              `Wenn Sie Ihre Rechte verletzt sehen, können Sie sich bei der spanischen Datenschutzbehörde beschweren: <a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>.`,
            ],
          },
        ],
      },
      cookies: {
        title: `Cookie-Richtlinie`,
        description: `Welche Cookies flipperpool.com verwendet und wie Sie sie annehmen, ablehnen oder ändern.`,
        sections: [
          {
            heading: `Was Cookies sind`,
            body: [
              `Cookies sind kleine Dateien, die eine Website auf Ihrem Gerät speichert. Wir nutzen auch den lokalen Speicher des Browsers, der ähnlich funktioniert.`,
            ],
          },
          {
            heading: `Welche wir verwenden`,
            body: [
              `Optionale werden erst nach Ihrer Zustimmung geladen.`,
              `<table><thead><tr><th>Name</th><th>Anbieter</th><th>Zweck</th><th>Dauer</th></tr></thead><tbody><tr><td>fp_consent</td><td>Eigener (lokaler Speicher)</td><td>Notwendig: Ihre Auswahl merken</td><td>12 Monate</td></tr><tr><td>fp_chat</td><td>Eigener (Sitzungsspeicher)</td><td>Notwendig, wenn Sie den Chat nutzen: das Gespräch offen halten</td><td>Bis zum Schließen des Tabs</td></tr><tr><td>_ga, _ga_66DVYC9C4M</td><td>Google Analytics</td><td>Messung: Besuche zählen und Nutzung verstehen</td><td>Bis zu 2 Jahre</td></tr><tr><td>_gcl_au</td><td>Google Ads</td><td>Werbung: messen, ob eine Anzeige zu Anfragen führt</td><td>90 Tage</td></tr><tr><td>_gcl_ls</td><td>Google Ads (lokaler Speicher)</td><td>Werbung: Herkunft der Anzeige speichern</td><td>Bis Sie ihn löschen</td></tr></tbody></table>`,
              `Wenn Sie nur eine der beiden Kategorien akzeptieren, können Google-Dienste der anderen Signale ohne Cookies erhalten.`,
            ],
          },
          {
            heading: `Auswahl ändern oder widerrufen`,
            body: [
              `Das ist jederzeit möglich: <button type="button" data-cookie-settings>Cookie-Einstellungen</button>. Beim Widerruf löschen wir die optionalen Cookies dieser Website. Sie können sie auch im Browser löschen.`,
            ],
          },
          {
            heading: `Weitere Informationen`,
            body: [
              `Google erklärt den Umgang mit diesen Daten auf der <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">Seite für Partnerwebsites</a>. Alles Weitere steht in unserer <a href="/de/datenschutz/">Datenschutzerklärung</a>.`,
            ],
          },
        ],
      },
    },
  },
  fr: {
    updated: `Dernière mise à jour : 29 décembre 2026`,
    back: `Retour au site`,
    note: `Ceci est une traduction. En cas de divergence, la version espagnole prévaut.`,
    docs: {
      notice: {
        title: `Mentions légales`,
        description: `Titulaire, conditions d’utilisation et coordonnées de flipperpool.com.`,
        sections: [
          {
            heading: `Titulaire du site`,
            body: [
              `Flipper Pool est le nom commercial du titulaire de ce site :`,
            ],
            list: [
              `<strong>Raison sociale:</strong> ${B.legalName}`,
              `<strong>Numéro fiscal (NIF):</strong> ${B.taxId}`,
              `<strong>Siège:</strong> ${B.legalAddress}`,
              `<strong>E-mail:</strong> ${mail}`,
              `<strong>Téléphone:</strong> ${tel}`,
            ],
          },
          {
            heading: `Utilisation du site`,
            body: [
              `Ce site présente nos services de construction, rénovation et entretien de piscines et permet de demander un devis. Le visiteur s’engage à l’utiliser de manière licite et à fournir des informations exactes dans le formulaire.`,
              `Les informations sont indicatives. Seul le devis remis par écrit nous engage.`,
            ],
          },
          {
            id: CHAT_LEGAL_ID,
            heading: `Chat avec intelligence artificielle`,
            body: [
              `C’est un assistant automatique qui répond, pas une personne, et il peut se tromper. Ses réponses sont indicatives : elles ne constituent pas un devis et ne nous engagent pas.`,
              `<strong>Les conversations sont enregistrées.</strong> Nous conservons tout ce qui est écrit dans le chat pour traiter les demandes et vérifier le fonctionnement de l’assistant. Ces données sont supprimées du site au bout de 90 jours et nous en gardons une copie par e-mail. Plus de détails dans la <a href="/fr/confidentialite/">politique de confidentialité</a>.`,
              `<strong>Il est interdit de communiquer des informations sensibles dans le chat</strong>, qu’elles vous concernent ou concernent d’autres personnes : pièces d’identité, données bancaires ou de carte, mots de passe, données de santé, opinions politiques, religion ou orientation sexuelle, entre autres. Pour demander un devis, votre nom, un e-mail ou un téléphone, les dimensions et l’adresse suffisent. Si vous avez écrit quelque chose de sensible par erreur, prévenez-nous à ${mail} et nous le supprimerons.`,
            ],
          },
          {
            heading: `Images et avis`,
            body: [
              `Les photos de piscines et la vidéo d’accueil sont des illustrations et ne montrent pas nos réalisations, sauf mention contraire.`,
              `Les opinions sont une sélection d’avis publiés sur notre fiche Google, résumés et, le cas échéant, traduits. Nous ne vérifions pas si leurs auteurs ont fait appel à nous. Les textes complets sont consultables sur Google.`,
            ],
          },
          {
            heading: `Propriété intellectuelle`,
            body: [
              `Les textes, le logo et le design appartiennent au titulaire ou sont utilisés avec autorisation. Toute reproduction commerciale sans accord est interdite.`,
            ],
          },
          {
            heading: `Liens et responsabilité`,
            body: [
              `Nous ne sommes pas responsables du contenu des sites tiers vers lesquels nous renvoyons. Nous veillons à ce que ce site soit disponible et à jour, mais des interruptions ou des erreurs sont possibles ; merci de nous les signaler.`,
            ],
          },
          {
            heading: `Droit applicable`,
            body: [
              `Le droit espagnol s’applique. Si vous êtes consommateur, vous conservez les droits et les tribunaux que vous reconnaît la loi de votre lieu de résidence.`,
            ],
          },
        ],
      },
      privacy: {
        title: `Politique de confidentialité`,
        description: `Quelles données personnelles Flipper Pool traite, pourquoi, et comment exercer vos droits.`,
        sections: [
          {
            heading: `Responsable`,
            body: [
              `Le responsable du traitement de vos données est :`,
            ],
            list: [
              `<strong>Raison sociale:</strong> ${B.legalName}`,
              `<strong>Numéro fiscal (NIF):</strong> ${B.taxId}`,
              `<strong>Siège:</strong> ${B.legalAddress}`,
              `<strong>E-mail:</strong> ${mail}`,
              `<strong>Téléphone:</strong> ${tel}`,
            ],
          },
          {
            heading: `Quelles données et pourquoi`,
            body: [
              `Lorsque vous envoyez le formulaire, nous recevons vos nom, téléphone, e-mail, province, commune, langue et message. Nous les utilisons uniquement pour vous répondre, organiser la visite et préparer le devis. Si vous nous appelez ou nous écrivez, nous traitons vos données dans le même but.`,
              `Dans le formulaire, vous pouvez aussi, si vous le souhaitez, ajouter des photos du terrain et nous dire comment vous nous avez connus. Les photos nous aident à préparer le devis : nous les réduisons sur votre appareil, supprimons leurs données cachées, comme la localisation, et les recevons par e-mail sans les conserver sur le site. Évitez d’y faire figurer des personnes. La façon dont vous nous avez connus nous sert uniquement à savoir quels canaux nous amènent des clients.`,
              `Si vous acceptez les cookies de mesure ou de publicité, des données de navigation sont aussi traitées. Voir la <a href="/fr/cookies/">politique de cookies</a>.`,
              `Nous ne prenons aucune décision automatisée et n’établissons aucun profil avec les données du formulaire.`,
              `Si vous demandez un devis depuis le simulateur de piscine, nous recevons vos nom, téléphone, commune, province, langue, votre e-mail, la taille et votre message si vous les indiquez, la piscine dessinée et l’image de votre jardin. La photo reste sur votre appareil jusqu’à ce que vous appuyiez sur « Envoyer », et ses données cachées, comme la localisation, sont supprimées. Le site ne la conserve pas : elle nous parvient par e-mail. Évitez d’y faire figurer des personnes.`,
              `Le chat du site est assuré par une intelligence artificielle. Nous conservons la conversation et les données que vous y laissez (nom, e-mail, téléphone, dimensions et adresse) pour vous répondre, préparer le devis et vérifier que l’assistant fonctionne bien. Pour limiter l’usage, nous comptons les messages par adresse IP et supprimons ce décompte sous un à deux jours. N’indiquez dans le chat ni données sensibles ni données d’autres personnes.`,
            ],
          },
          {
            heading: `Base légale`,
            body: [
              `Pour les demandes, des mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD). Pour les cookies facultatifs, votre consentement (art. 6.1.a), que vous pouvez retirer à tout moment.`,
              `Les champs du formulaire sont nécessaires, sauf ceux indiqués comme facultatifs ; sans eux, nous ne pouvons pas préparer le devis. Pour la façon dont vous nous avez connus, notre intérêt légitime à évaluer quels canaux fonctionnent (art. 6.1.f), auquel vous pouvez vous opposer en nous écrivant.`,
              `Pour le chat, l’exécution de mesures précontractuelles à votre demande (art. 6.1.b) et notre intérêt légitime à vérifier que l’assistant fonctionne bien et à éviter les abus (art. 6.1.f), auquel vous pouvez vous opposer en nous écrivant. Si vous préférez ne pas l’utiliser, le formulaire et le téléphone restent disponibles.`,
            ],
          },
          {
            heading: `Durée de conservation`,
            body: [
              `Le temps nécessaire au traitement de votre demande. Si vous faites appel à nous, pendant la relation et les délais exigés par la loi. Les données sont ensuite supprimées.`,
              `Les conversations du chat sont supprimées du site au bout de 90 jours. Les copies reçues par e-mail suivent la règle ci-dessus.`,
            ],
          },
          {
            heading: `Qui y a accès`,
            body: [
              `Nous ne vendons pas vos données. Y ont accès les prestataires qui font fonctionner le site et la messagerie : Cloudflare (hébergement), Google (messagerie et, seulement si vous l’acceptez, mesure et publicité) et le professionnel qui assure la maintenance du site, qui reçoit une copie des demandes. Ainsi que les autorités, lorsque la loi l’exige.`,
              `Cloudflare et Google peuvent traiter des données hors de l’Espace économique européen, dans le cadre du Data Privacy Framework UE-États-Unis ou de clauses contractuelles types.`,
              `Si vous utilisez le chat, vos messages sont envoyés au fournisseur d’intelligence artificielle qui génère les réponses. Auparavant, nous masquons les e-mails et téléphones détectés ; le reste, comme votre nom ou votre adresse, est transmis. Le professionnel qui assure la maintenance du site reçoit une copie des conversations.`,
            ],
          },
          {
            heading: `Vos droits`,
            body: [
              `Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données, et vous opposer à leur traitement, en écrivant à ${mail}. En cas de doute, nous pouvons vous demander de justifier votre identité.`,
              `Si vous estimez que vos droits n’ont pas été respectés, vous pouvez saisir l’Agence espagnole de protection des données : <a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>.`,
            ],
          },
        ],
      },
      cookies: {
        title: `Politique de cookies`,
        description: `Les cookies utilisés par flipperpool.com et comment les accepter, les refuser ou les modifier.`,
        sections: [
          {
            heading: `De quoi s’agit-il`,
            body: [
              `Les cookies sont de petits fichiers qu’un site enregistre sur votre appareil. Nous utilisons aussi le stockage local du navigateur, qui fonctionne de façon similaire.`,
            ],
          },
          {
            heading: `Lesquels nous utilisons`,
            body: [
              `Les cookies facultatifs ne sont chargés qu’après votre accord.`,
              `<table><thead><tr><th>Nom</th><th>Fournisseur</th><th>Finalité</th><th>Durée</th></tr></thead><tbody><tr><td>fp_consent</td><td>Nous (stockage local)</td><td>Nécessaire : mémoriser votre choix</td><td>12 mois</td></tr><tr><td>fp_chat</td><td>Nous (stockage de session)</td><td>Nécessaire si vous utilisez le chat : garder la conversation ouverte</td><td>Jusqu’à la fermeture de l’onglet</td></tr><tr><td>_ga, _ga_66DVYC9C4M</td><td>Google Analytics</td><td>Mesure : compter les visites et comprendre l’usage du site</td><td>Jusqu’à 2 ans</td></tr><tr><td>_gcl_au</td><td>Google Ads</td><td>Publicité : mesurer si une annonce génère des contacts</td><td>90 jours</td></tr><tr><td>_gcl_ls</td><td>Google Ads (stockage local)</td><td>Publicité : conserver l’origine de l’annonce</td><td>Jusqu’à sa suppression</td></tr></tbody></table>`,
              `Si vous n’acceptez qu’une des deux catégories, les services Google de l’autre peuvent recevoir des signaux sans cookies.`,
            ],
          },
          {
            heading: `Modifier ou retirer votre choix`,
            body: [
              `C’est possible à tout moment : <button type="button" data-cookie-settings>Paramétrer les cookies</button>. Au retrait, nous supprimons les cookies facultatifs de ce site. Vous pouvez aussi les supprimer dans votre navigateur.`,
            ],
          },
          {
            heading: `En savoir plus`,
            body: [
              `Google explique comment il traite ces données sur sa <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">page dédiée aux sites partenaires</a>. Le reste figure dans notre <a href="/fr/confidentialite/">politique de confidentialité</a>.`,
            ],
          },
        ],
      },
    },
  },
};
