import type { Display, Faq, SiteConfig } from '../config-schema'

/**
 * The Spanish half of site.config.ts. Facts (phone, address, hours, areas,
 * counts) still come from the English config; this file only holds the words
 * a Spanish-speaking visitor reads. Written as natural Texas Spanish in the
 * "usted" form, not translated word for word. Nothing here adds a claim the
 * English copy does not make.
 */

export interface EsService {
  name: string
  shortDescription: string
  /** Finishes the sentence "El precio ..." on the service page. */
  priceNote: string
  faqs: Faq[]
  /** Short sentence used in the page title, kept under the 60 character limit. */
  titleName: string
}

const WARRANTY_Q = '¿La espuma tiene garantía?'
const WARRANTY_A =
  'Sí. Cowboy Spray Foam ofrece garantía de por vida en la espuma de celda abierta y de celda cerrada. Pida los detalles por escrito cuando reciba su cotización.'

export const ES_SERVICES: Record<string, EsService> = {
  'open-cell-spray-foam': {
    name: 'Espuma de Celda Abierta',
    titleName: 'Espuma de Celda Abierta',
    shortDescription:
      'Espuma ligera que se expande, sella las fugas de aire y aísla en una sola pasada. Común en áticos, paredes interiores y techos.',
    priceNote: 'se cotiza después de una inspección gratis',
    faqs: [
      {
        q: '¿Debo usar celda abierta o celda cerrada en mi ático?',
        a: 'Depende del espacio, de la profundidad que haya para trabajar y de lo que esté pasando hoy en el ático. Lo revisamos durante la inspección gratis y le decimos cuál le conviene, en lugar de venderle la más cara por costumbre.',
      },
      {
        q: '¿La espuma de celda abierta ayuda con el ruido?',
        a: 'Sí. La espuma de celda abierta es suave y absorbe bien el sonido, por eso se usa seguido en paredes interiores y techos entre cuartos, además de en la cubierta del techo.',
      },
      {
        q: '¿La celda abierta funciona como barrera de vapor?',
        a: 'No. La celda abierta deja pasar el vapor, o sea que deja pasar la humedad. La de celda cerrada es la que funciona como retardador de vapor. Cuál conviene en su caso lo define la inspección.',
      },
      {
        q: '¿Qué valor R da la espuma de celda abierta?',
        a: 'La espuma de celda abierta normalmente da alrededor de R-3.5 a R-3.8 por pulgada. Como se expande tanto, llena la cavidad y sella las fugas de aire al mismo tiempo, y eso es buena parte de lo que aporta a la comodidad de la casa.',
      },
      {
        q: WARRANTY_Q,
        a: WARRANTY_A,
      },
      {
        q: '¿Hacen trabajos comerciales de celda abierta, o solo casas?',
        a: 'Sí. Hacemos trabajos residenciales y comerciales, y ningún trabajo es demasiado grande ni demasiado pequeño. Díganos qué tipo de edificio es y vamos a verlo.',
      },
    ],
  },
  'closed-cell-spray-foam': {
    name: 'Espuma de Celda Cerrada',
    titleName: 'Espuma de Celda Cerrada',
    shortDescription:
      'Espuma densa y rígida que resiste la humedad y le da firmeza a la estructura. Común en edificios metálicos, espacios bajo la casa y vigas perimetrales.',
    priceNote: 'se cotiza después de una inspección gratis',
    faqs: [
      {
        q: '¿Por qué escoger celda cerrada en lugar de celda abierta?',
        a: 'La celda cerrada es densa y rígida, funciona como retardador de vapor, resiste el agua y le da firmeza a lo que se aplica. También da más aislamiento por pulgada, lo cual importa cuando la cavidad es poco profunda.',
      },
      {
        q: '¿Se puede usar celda cerrada en un edificio metálico o en un granero de postes?',
        a: 'Los edificios metálicos y los graneros de postes son uno de los usos comunes de la celda cerrada, porque se pega al panel, sella las uniones y no le afecta la humedad que suda el acero. Cuéntenos del edificio y vamos a verlo.',
      },
      {
        q: '¿La celda cerrada sirve para el espacio bajo la casa (crawlspace)?',
        a: 'Los crawlspaces, las vigas perimetrales y las paredes de sótano son usos comunes de la celda cerrada, por la misma razón: son espacios húmedos donde un retardador de vapor importa tanto como el valor de aislamiento.',
      },
      {
        q: '¿Qué valor R da la espuma de celda cerrada?',
        a: 'La celda cerrada normalmente da alrededor de R-6 a R-7 por pulgada, casi el doble que la celda abierta. Por eso es la respuesta habitual cuando hay poco espacio para trabajar.',
      },
      {
        q: WARRANTY_Q,
        a: WARRANTY_A,
      },
    ],
  },
  'blown-in-insulation': {
    name: 'Aislamiento Soplado',
    titleName: 'Aislamiento Soplado',
    shortDescription:
      'Aislamiento suelto que se sopla en el ático con una manguera y rellena alrededor de la estructura, los ductos y el cableado.',
    priceNote: 'se cotiza después de una inspección gratis',
    faqs: [
      {
        q: '¿Pueden agregar aislamiento soplado encima del que ya tengo?',
        a: 'Reforzar un ático delgado o aplastado es una de las razones más comunes para soplar aislamiento. Si el suyo vale la pena reforzarlo o conviene quitarlo primero es lo que responde la inspección gratis.',
      },
      {
        q: '¿Cómo sé si tengo suficiente aislamiento en el ático?',
        a: 'Si se ven los bordes de las vigas del techo, normalmente no hay mucho. En lugar de adivinar desde el piso, vamos, medimos lo que hay en el ático y le decimos dónde está. Esa visita es gratis.',
      },
      {
        q: '¿Soplan celulosa o fibra de vidrio?',
        a: 'Los dos materiales existen y los dos se usan en áticos. La celulosa normalmente da alrededor de R-3.2 a R-3.8 por pulgada y la fibra de vidrio alrededor de R-2.2 a R-2.7 por pulgada. Cuál le conviene a su ático se decide en la inspección.',
      },
      {
        q: '¿El aislamiento soplado es más barato que la espuma?',
        a: 'En general el soplado es la forma más económica de subir el valor R de un ático, mientras que la espuma además sella el aire. Cotizamos el trabajo después de verlo, para que compare las dos opciones con su propio ático.',
      },
    ],
  },
  'batt-insulation': {
    name: 'Aislamiento en Mantas',
    titleName: 'Aislamiento en Mantas',
    shortDescription:
      'Mantas precortadas que se colocan entre postes, vigas y cabrios. Comunes en obra nueva y en remodelaciones con las paredes abiertas.',
    priceNote: 'se cotiza después de una inspección gratis',
    faqs: [
      {
        q: '¿Uso mantas o espuma en una casa nueva?',
        a: 'Depende del presupuesto y de cómo esté construido el ensamble. Las mantas son la opción económica cuando las paredes están abiertas y la cavidad es estándar. La espuma cuesta más y además sella el aire. Recorremos el trabajo y le damos los dos precios.',
      },
      {
        q: '¿Mantas con papel (faced) o sin papel (unfaced)?',
        a: 'El papel funciona como retardador de vapor, y de qué lado va depende del clima y del ensamble. No es una decisión para tomar desde un catálogo, así que la resolvemos en la inspección.',
      },
      {
        q: '¿Por qué a veces las mantas no rinden lo esperado?',
        a: 'Una manta solo alcanza su valor nominal cuando queda bien ajustada. Los huecos alrededor del cableado y de las cajas, o una manta apretada en un espacio muy chico, le restan rendimiento. Colocarlas bien es la mayor parte del trabajo.',
      },
      {
        q: '¿Instalan mantas en edificios comerciales?',
        a: 'Sí. Hacemos trabajos residenciales y comerciales de cualquier tamaño. Cuéntenos del edificio y vamos a verlo.',
      },
    ],
  },
  'insulation-removal': {
    name: 'Retiro de Aislamiento',
    titleName: 'Retiro de Aislamiento',
    shortDescription:
      'Retiro del aislamiento viejo que está mojado, aplastado, contaminado o que estorba para instalar el nuevo.',
    priceNote: 'se cotiza después de una inspección gratis',
    faqs: [
      {
        q: '¿Tengo que quitar primero el aislamiento viejo?',
        a: 'No siempre. El aislamiento viejo normalmente se quita cuando está mojado, con moho, aplastado, contaminado por roedores o plagas, o estorba para la instalación nueva. Si el suyo está bien, se lo decimos y lo dejamos.',
      },
      {
        q: '¿Pueden quitar el aislamiento viejo e instalar el nuevo en el mismo trabajo?',
        a: 'Sí. El retiro y la instalación son servicios nuestros, así que sale el material viejo y entra la espuma, el aislamiento soplado o las mantas sin pasarle el trabajo a otra empresa.',
      },
      {
        q: '¿Por qué importa el retiro antes de la espuma?',
        a: 'La espuma necesita pegarse a la superficie donde se aplica. Limpiar la cavidad le da una superficie limpia, y por eso el retiro suele ser el primer paso en un ático viejo.',
      },
      {
        q: '¿Cómo sé si mi aislamiento tiene que salir?',
        a: 'Eso lo responde la inspección gratis. Revisamos el estado de lo que hay arriba y le decimos si vale la pena conservarlo, reforzarlo o quitarlo.',
      },
    ],
  },
  'popcorn-ceiling-removal': {
    name: 'Quitar Techo de Palomitas',
    titleName: 'Quitar Techo de Palomitas',
    shortDescription:
      'Quitar la textura de palomitas (popcorn) del techo para dejarlo liso o terminado como usted prefiera. Se cotiza después de una inspección gratis.',
    priceNote: 'se cotiza después de una inspección gratis',
    faqs: [
      {
        q: '¿Quitan el techo de palomitas (popcorn)?',
        a: 'Sí. Quitar el techo de palomitas es uno de nuestros servicios. Llame o envíe el formulario con unos datos de los cuartos y fijaremos una hora para ir a verlos.',
      },
      {
        q: '¿Cuánto cuesta quitar el techo de palomitas?',
        a: 'Depende de cuánto techo hay, de qué tan altos son los techos, de si la textura ya fue pintada encima y de cómo quiere que quede el techo después. Por eso cotizamos después de verlo, y la inspección y la cotización son gratis.',
      },
      {
        q: '¿Hay que mandar a probar la textura antes de quitarla?',
        a: 'Si su casa es antigua, vale la pena preguntarlo. La textura de palomitas que se aplicó hace décadas puede contener asbesto, y una prueba de laboratorio con una muestra pequeña se lo confirma antes de raspar o lijar nada. Mencione la edad de la casa cuando llame.',
      },
      {
        q: '¿Cómo va a quedar el techo después?',
        a: 'Depende de lo que usted quiera y de lo que incluya la cotización, así que pregunte qué está incluido antes de aceptar. Un techo liso, una textura más ligera y pintura son las opciones comunes, y cada una cambia el trabajo.',
      },
      {
        q: '¿Cuánto tarda en quitarse el techo de palomitas?',
        a: 'Depende de cuántos cuartos son, de la altura de los techos y del acabado que quiera después. Le damos un tiempo estimado con la cotización, cuando ya hayamos visto el trabajo.',
      },
    ],
  },
}

/** Same order as config.faqs. A length mismatch throws at build, see localized.ts. */
export const ES_FAQS: Faq[] = [
  {
    q: '¿Qué tipos de aislamiento instalan?',
    a: 'Espuma de celda abierta, espuma de celda cerrada, aislamiento soplado, aislamiento en mantas y retiro de aislamiento, para casas y propiedades comerciales. También quitamos techos de palomitas.',
  },
  {
    q: '¿Hacen algo además de aislamiento?',
    a: 'Sí. Quitar techo de palomitas también es uno de nuestros servicios. Llame o envíe el formulario con unos datos de los cuartos y fijaremos una hora para verlos. La inspección y la cotización son gratis.',
  },
  {
    q: '¿De verdad es gratis la cotización?',
    a: 'Sí. La inspección y la cotización son gratis. Vamos, revisamos el ático, las paredes o el espacio bajo la casa, y le decimos lo que realmente necesita antes de hablar de dinero.',
  },
  {
    q: '¿Celda abierta o celda cerrada, cuál necesito?',
    a: 'La celda abierta es más ligera, se expande más y calla la casa. La celda cerrada es densa, resiste la humedad y da más aislamiento por pulgada. Cuál conviene depende del espacio, y la inspección gratis es donde se decide.',
  },
  {
    q: '¿Cuánto cuesta el aislamiento?',
    a: 'Depende de los pies cuadrados, del material, del espesor y de si hay que quitar aislamiento viejo primero. Por eso cotizamos el trabajo después de verlo, en lugar de dar un número por teléfono.',
  },
  {
    q: '¿En qué zonas trabajan?',
    a: 'Dentro de unas treinta millas de Fort Worth y unas treinta millas de Dallas, además de todo el condado de Wise alrededor de nuestra base en Decatur. Eso cubre Arlington, Keller, Southlake, Weatherford, Plano, Frisco y los pueblos de en medio.',
  },
  {
    q: '¿Hacen trabajos comerciales además de casas?',
    a: 'Sí. Residenciales y comerciales, y ningún trabajo es demasiado grande ni demasiado pequeño.',
  },
  {
    q: '¿Hay garantía?',
    a: 'Hay garantía de por vida en la espuma de celda abierta y de celda cerrada. No cubre el aislamiento soplado, las mantas ni el retiro. Pida los detalles por escrito cuando reciba su cotización.',
  },
  {
    q: '¿Quitan el aislamiento viejo?',
    a: 'Sí, el retiro de aislamiento es uno de nuestros servicios. El material viejo se quita cuando está mojado, aplastado, contaminado o estorba, y después se instala el aislamiento nuevo.',
  },
  {
    q: '¿Cuánto tarda un trabajo de aislamiento?',
    a: 'Depende del tamaño del espacio y de si hay que quitar algo primero. Le damos un tiempo estimado con la cotización, cuando ya hayamos visto el trabajo.',
  },
  {
    q: '¿Cuál es su horario, y pueden trabajar fuera de ese horario?',
    a: 'De lunes a viernes, de 9 AM a 5 PM El dueño contesta el teléfono en horario de oficina, y se puede trabajar fuera de horario cuando el trabajo lo requiere.',
  },
  {
    q: '¿Cómo empiezo?',
    a: 'Llame o envíe el formulario con unos datos del espacio. Fijaremos una hora para ir a verlo y darle una cotización gratis.',
  },
]

export const ES_DAYS: Record<string, string> = {
  Monday: 'Lunes',
  Tuesday: 'Martes',
  Wednesday: 'Miércoles',
  Thursday: 'Jueves',
  Friday: 'Viernes',
  Saturday: 'Sábado',
  Sunday: 'Domingo',
}

type Pages = SiteConfig['pages']
const d = (text: string, highlight: string | null): Display => ({ text, highlight })

export const ES_PAGES: Pages = {
  services: d('Servicios', null),
  howItWorks: d('Cómo Funciona', null),
  why: d('Por Qué Cowboy Spray Foam', 'Cowboy Spray Foam'),
  serviceAreas: d('Zonas de Servicio', null),
  faq: d('Preguntas', null),
  quote: d('Cotización Gratis', 'Gratis'),
  contact: d('Contacto', null),
}

export const ES_TAGLINE =
  'Aislamiento con espuma, soplado y en mantas, y también quitamos techo de palomitas, para casas y propiedades comerciales.'

export const ES_FOOTER_BLURB = 'Negocio familiar, cinco años de experiencia, con base en Decatur.'

export const ES_OFFER: NonNullable<SiteConfig['offer']> = {
  headline: 'Inspección de Aislamiento Gratis',
  detail:
    'Vamos, revisamos su ático, paredes o espacio bajo la casa, y le decimos lo que realmente necesita. Sin costo y sin compromiso. Mencione esta oferta cuando llame o envíe el formulario.',
  finePrint: null,
}

export const ES_HOME: SiteConfig['home'] = {
  hero: {
    brandLine: d('Selle una vez. Sienta la diferencia cada mes.', 'Selle una vez.'),
    lead: 'Negocio familiar, cinco años de experiencia, y ningún trabajo es demasiado grande ni demasiado pequeño.',
    trust: [
      { icon: 'pin', text: 'Servimos Fort Worth, Dallas y el condado de Wise', href: '/es/zonas-de-servicio' },
      { icon: 'family', text: 'Negocio familiar', href: null },
      { icon: 'warranty', text: 'Garantía de por vida en la espuma', href: null },
    ],
  },
  serviceAreas: { eyebrow: 'Servimos Fort Worth, Dallas y el condado de Wise' },
  comparison: {
    eyebrow: 'Compare tipos de aislamiento',
    heading: d('¿No sabe cuál necesita su propiedad?', 'cuál'),
    body: 'La espuma de celda abierta, la de celda cerrada y el aislamiento soplado hacen trabajos distintos. Aquí está la versión corta de cada uno y para qué suele ser la mejor opción.',
    hint: 'Escoja un tipo',
  },
  benefits: {
    eyebrow: 'Por qué espuma',
    heading: 'Aislamiento que sella',
    headingSecondLine: 'además de aislar',
    cards: [
      {
        icon: 'seal',
        title: 'Sella y aísla en una sola pasada',
        body: 'La espuma se expande hacia los huecos que las mantas dejan abiertos, así que las fugas de aire y el aislamiento se resuelven al mismo tiempo.',
      },
      {
        icon: 'bill',
        title: 'Puede bajar el gasto de aire acondicionado y calefacción',
        body: 'Gran parte de lo que una casa pierde se va por fugas de aire. Cerrarlas es lo que normalmente se nota en el recibo.',
      },
      {
        icon: 'moisture',
        title: 'La celda cerrada controla la humedad',
        body: 'La espuma de celda cerrada funciona como retardador de vapor, resiste el agua y le da firmeza a las paredes y a la cubierta del techo donde se aplica.',
      },
      {
        icon: 'quiet',
        title: 'La celda abierta calla la casa',
        body: 'La espuma de celda abierta es suave y absorbe el sonido, por eso se ve también en paredes interiores y techos, no solo en áticos.',
      },
      {
        icon: 'heat',
        title: 'Hecha para los áticos de Texas',
        body: 'Mantener adentro el aire acondicionado y afuera el calor del ático es la mayor parte del problema de comodidad en esta parte del estado.',
      },
      {
        icon: 'warranty',
        title: 'Garantía de por vida en la espuma',
        body: 'La espuma de celda abierta y de celda cerrada tiene garantía de por vida. Pida los detalles por escrito con su cotización.',
      },
    ],
  },
  process: { heading: 'De su llamada a la revisión final' },
  quote: {
    heading: d('¿Listo para dejar de pagar por calentar y enfriar la calle?', 'calentar y enfriar la calle'),
    subheading:
      'Cuéntenos del espacio y fijaremos una hora para ir a verlo. La inspección y la cotización son gratis.',
    note: 'Contestamos el teléfono en horario de oficina, y hacemos trabajos fuera de horario cuando el trabajo lo requiere.',
  },
}

export const ES_PROCESS_STEPS: SiteConfig['processSteps'] = [
  {
    icon: 'call',
    title: 'Llame o envíe el formulario',
    body: 'Cuéntenos del espacio: ático, paredes, espacio bajo la casa, edificio metálico u obra nueva. Los pies cuadrados aproximados ayudan, pero podemos trabajar sin ellos.',
  },
  {
    icon: 'inspect',
    title: 'Inspección y cotización gratis',
    body: 'Vamos, vemos lo que tiene y le cotizamos el trabajo. La visita no cuesta nada y no hay ningún compromiso.',
  },
  {
    icon: 'install',
    title: 'Instalación',
    body: 'Si contrató el retiro, primero sale el aislamiento viejo; después se instala la espuma, el aislamiento soplado o las mantas.',
  },
  {
    icon: 'walkthrough',
    title: 'Revisión final',
    body: 'Revisamos el trabajo terminado con usted y respondemos sus preguntas antes de irnos.',
  },
]

export const ES_COMPARISON_TABS: Record<string, { name: string; description: string; body: string; bestFor: string[] }> = {
  'open-cell': {
    name: 'Celda Abierta',
    description: 'Ligera, se expande, silenciosa',
    body: 'La espuma de celda abierta se expande mucho, así que llega a los huecos y los sella mientras aísla. Es más ligera y flexible que la de celda cerrada, y es la mejor de las dos para calmar el ruido en una casa.',
    bestFor: ['Áticos', 'Paredes interiores', 'Techos', 'Control de sonido entre cuartos'],
  },
  'closed-cell': {
    name: 'Celda Cerrada',
    description: 'Densa, rígida, resiste la humedad',
    body: 'La espuma de celda cerrada es densa y rígida. Resiste la humedad, funciona como retardador de vapor y da casi el doble de aislamiento por pulgada, por eso es la respuesta donde hay poco espacio.',
    bestFor: ['Edificios metálicos', 'Espacios bajo la casa (crawlspace)', 'Vigas perimetrales', 'Paredes de sótano', 'Paredes exteriores'],
  },
  'blown-in': {
    name: 'Aislamiento Soplado',
    description: 'Material suelto, soplado con manguera',
    body: 'El aislamiento soplado es material suelto que se aplica con una manguera sobre y alrededor de la estructura del ático. Entra en los espacios irregulares y es la forma más común de devolverle espesor a un ático delgado o aplastado.',
    bestFor: ['Reforzar un ático', 'Rellenar espacios irregulares', 'Mejoras de ático con presupuesto limitado'],
  },
}

/** Form copy. Option values posted to the platform stay in English; only the labels change. */
export const ES_FORM = {
  messageLabel: 'Cuéntenos del proyecto',
  messagePlaceholder:
    'Ático, paredes, espacio bajo la casa, edificio metálico u obra nueva. Los pies cuadrados aproximados si los sabe, y si hay que quitar aislamiento viejo.',
  submitLabel: 'Solicitar Mi Cotización Gratis',
  timeframeLabel: '¿Para cuándo lo necesita?',
  timeframeOptions: ['Lo antes posible', 'Dentro de un mes', 'Solo quiero conocer precios'],
}

/** Spanish alt text per image, keyed by filename. Same subject as the English alt, written for a Spanish reader. */
export const ES_ALTS: Record<string, string> = {
  'attic-blown-in-fiberglass.jpg':
    'Fibra de vidrio suelta soplada en capa gruesa sobre el piso de un ático, debajo de vigas oscuras de madera',
  'attic-blown-in-loose-fill.jpg':
    'Capa gruesa de fibra de vidrio suelta sobre el piso de un ático, iluminada desde un costado',
  'closed-cell-metal-building-roof.jpg':
    'Espuma blanca cubriendo la cubierta y los largueros del techo de un edificio metálico sobre estructura de acero pintada de rojo',
  'closed-cell-warehouse-wall.jpg':
    'Espuma aislante en una pared alta de bodega junto a una plataforma elevadora y una puerta enrollable',
  'cowboy-spray-foam-truck-wrap.jpg':
    'Rotulado del camión de la empresa con el sombrero vaquero encima de la leyenda de servicios de aislamiento con espuma',
  'finished-foam-barn-interior.jpg':
    'Espuma blanca terminada en el techo y las paredes de un granero metálico, con escaleras de mano adentro',
  'finished-foam-shop-ceiling.jpg':
    'Espuma terminada en el techo y las paredes de un taller metálico con puerta enrollable y piso de concreto',
  'foam-carport-metal-roof.jpg':
    'Espuma gruesa aplicada debajo del techo de un patio cubierto, sobre una mesa de billar y un área de almacenamiento',
  'foam-ceiling-metal-walls-stairs.jpg':
    'Techo de espuma rociada sobre paneles metálicos, con una escalera de madera y una viga de descanso al frente',
  'hero-foam-shop-ceiling.jpg':
    'Espuma rociada cubriendo los paneles y los largueros del techo de un edificio metálico, con luces empotradas en la cubierta',
  'installer-on-stilts-spraying-ceiling.jpg':
    'Instalador sobre zancos rociando espuma en el techo de un cuarto pequeño con estructura de madera',
  'installer-scaffold-barn-roof.jpg':
    'Instalador en una torre de andamio rociando espuma debajo del techo de un granero, con un campo abierto atrás',
  'installer-spraying-foam-garage-wall.jpg':
    'Instalador con traje azul y respirador rociando espuma blanca en una pared bajo vigas de piso expuestas',
  'installer-trimming-foam-wall.jpg':
    'Trabajador recortando con una cuchilla larga la espuma ya curada al ras de los postes en una pared de madera',
  'stock-fiberglass-batts-wall-studs.jpg':
    'Mantas rosas de fibra de vidrio colocadas entre postes de madera mientras un instalador presiona una manta en su lugar',
  'stock-spray-foam-ceiling-joists.jpg':
    'Espuma rociada entre vigas de techo y postes de pared en un cuarto sin acabados durante una remodelación',
}
