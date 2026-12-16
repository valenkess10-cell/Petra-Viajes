export const tipos = [
  { id: 'playa', nombre: 'Playa' },
  { id: 'montana', nombre: 'Montaña' },
  { id: 'naturaleza', nombre: 'Naturaleza' },
  { id: 'termas', nombre: 'Termas' },
]

export const regiones = [
  { id: 'larioja', nombre: 'La Rioja' },
  { id: 'argentina', nombre: 'Argentina' },
  { id: 'sudamerica', nombre: 'Sudamérica' },
  { id: 'caribe', nombre: 'Caribe y Norteamérica' },
  { id: 'europa', nombre: 'Europa' },
  { id: 'resto-del-mundo', nombre: 'Resto del mundo' },
]

// ---------------------------------------------------------------------------
// Catálogo de salidas 2027. Se edita acá; el sitio muestra solo lo que cargues.
//
// salida.fechas   fechas de inicio ('AAAA-MM-DD', todas del mismo mes). Cuando pasa la
//                 fecha, la salida deja de mostrarse sola. Con `hasta` se muestra como rango.
// Todo lo demás es opcional: duracion, sale, ascenso, precios, precioAnterior, tarifas,
// notaPrecios, adicionales, ninos, promos, contado, financiacion, incluye, visitas,
// opcionales, hotel, condiciones. `imagen` también: sin foto se muestra un fondo con el nombre.
// ---------------------------------------------------------------------------

const marDelPlata = {
  nombre: 'Mar del Plata', lugar: 'Buenos Aires · Argentina',
  region: 'argentina', tipos: ['playa'],
  imagen: '/destinos/mar-del-plata.webp', imagenAlt: 'Playa Varese en Mar del Plata',
}

const marDelPlataComun = {
  sale: 'Terminal de Ómnibus, 12 hs',
  ascenso: ['La Rioja', 'Patquia', 'Chamical'],
  notaPrecios: 'Precios por persona, según la base o la habitación.',
  adicionales: [
    { nombre: 'Butaca cama', monto: 30000 },
    { nombre: 'Butacas preferenciales (panorámicas o cafetera)', monto: 15000 },
  ],
  promos: ['Promo especial: viajan 6 y pagan 5 (solo en habitación séxtuple).'],
}

const brasilComun = {
  ascenso: ['La Rioja', 'Catamarca', 'Santiago del Estero'],
  notaPrecios: 'Precio por persona, según la base y la habitación.',
  adicionales: [
    { nombre: 'Butaca cama', monto: 60000 },
    { nombre: 'Butaca semicama especial', monto: 30000 },
    { nombre: '7 cenas en restaurante buffet', monto: 180000 },
  ],
  incluye: [
    'Pasajes de ida y vuelta en micro mix (butacas semicama)',
    '7 noches en hotel 3 estrellas con desayunos',
    'Coordinador permanente',
    'Asistencia al viajero en destino',
  ],
}

const termasDestino = {
  nombre: 'Termas de Río Hondo', lugar: 'Santiago del Estero · Argentina',
  region: 'argentina', tipos: ['termas'],
  imagen: '/destinos/termas-rio-hondo.webp', imagenPos: 'center 60%',
  imagenAlt: 'Grupo de viajeros de Petra con la bandera de la agencia',
}

const termasSalida = {
  sale: 'Salida 23:50 hs desde La Rioja',
  ascenso: ['La Rioja'],
  adicionales: [{ nombre: 'Ascenso en Chilecito, Olta o Chamical', monto: 60000 }],
}

const catalogo = [
  {
    id: 'villa-gesell-enero', nombre: 'Villa Gesell', lugar: 'Buenos Aires · Argentina',
    region: 'argentina', tipos: ['playa'],
    descripcion: '8 días y 6 noches en micro desde La Rioja, con hotel 3 estrellas, desayunos y cenas.',
    imagen: '/destinos/villa-gesell.webp',
    imagenAlt: 'Costa de Villa Gesell con el mar al fondo',
    salida: {
      fechas: ['2027-01-03'],
      duracion: '8 días / 6 noches',
      sale: 'Terminal de Ómnibus, 12 hs',
      ascenso: ['La Rioja', 'Patquia', 'Chamical'],
      precios: [
        { nombre: 'Butaca semicama estándar', monto: 880000 },
        { nombre: 'Butaca cama estándar', monto: 920000 },
      ],
      notaPrecios: 'Precios por persona, en base a habitación para dos o tres.',
      incluye: [
        'Pasajes de ida y vuelta en micro',
        '6 noches en hotel 3 estrellas',
        'Desayunos y cenas',
        'Asistencia médica de emergencia',
        'Acompañamiento permanente de coordinador/a',
      ],
      hotel: { nombre: 'Hotel Cervantes', url: 'https://maps.app.goo.gl/ZYh9QKw3t4yUyjTG6' },
    },
  },
  {
    ...marDelPlata,
    id: 'mar-del-plata-03',
    descripcion: '6 noches en micro desde La Rioja, con hotel 2 o 3 estrellas, desayunos y cenas.',
    salida: {
      ...marDelPlataComun,
      fechas: ['2027-01-03'],
      duracion: '6 noches',
      precioAnterior: 740000,
      precios: [{ monto: 690000 }],
      contado: '10% de descuento pagando en efectivo contado.',
      tarifas: [
        {
          hotel: 'Hotel Garden', categoria: '3 estrellas', url: 'https://maps.app.goo.gl/8fePNLQ5jv7ytAoZA',
          items: [
            { nombre: 'Habitación de 2', monto: 735000 },
            { nombre: 'Habitación de 3', monto: 705000 },
            { nombre: 'Departamento de 4', monto: 676000 },
            { nombre: 'Departamento de 5', monto: 663000 },
          ],
        },
        {
          hotel: 'Hotel Il Sole', categoria: '2 estrellas', url: 'https://maps.app.goo.gl/axXRd1ZEhFFSeewYA',
          items: [
            { nombre: 'Habitación de 2', monto: 690000 },
            { nombre: 'Habitación de 3', monto: 662000 },
            { nombre: 'Habitación de 4', monto: 647000 },
          ],
        },
      ],
      incluye: [
        'Pasajes de ida y vuelta en micro (butaca semicama)',
        '6 noches en hotel 2 o 3 estrellas',
        'Desayunos y cenas',
        'Asistencia médica de emergencia',
        'Acompañamiento permanente de coordinador/a',
      ],
    },
  },
  {
    id: 'camboriu-enero', nombre: 'Balneário Camboriú', lugar: 'Santa Catarina · Brasil',
    region: 'sudamerica', tipos: ['playa'],
    descripcion: '7 noches en hotel 3 estrellas con desayunos, a 300 metros de la playa.',
    imagen: '/destinos/camboriu.webp', imagenAlt: 'Praia Central de Balneário Camboriú',
    salida: {
      ...brasilComun,
      fechas: ['2027-01-11', '2027-01-25'],
      duracion: '7 noches',
      precioAnterior: 1420000,
      precios: [{ monto: 1300000 }],
      contado: '10% de descuento pagando en efectivo contado.',
      tarifas: [
        {
          hotel: 'Hotel Suica Faber', categoria: '3 estrellas', url: 'https://maps.app.goo.gl/YgpcX5XPjf2sLhWt8',
          nota: 'Solo habitaciones dobles y triples. Céntrico, a 300 m de la playa.',
          items: [
            { nombre: 'Para 2 personas', monto: 1300000 },
            { nombre: 'Para 3 personas', monto: 1190000 },
          ],
        },
      ],
      promos: ['Promo familiar (consultar): 2 adultos y 2 niños de 6 a 14 años, $1.110.000 por cada uno.'],
    },
  },
  {
    id: 'canasvieiras-enero', nombre: 'Canasvieiras', lugar: 'Florianópolis · Brasil',
    region: 'sudamerica', tipos: ['playa'],
    descripcion: '7 noches en hotel 3 estrellas con desayunos, a 300 metros de la playa.',
    imagen: '/destinos/canasvieiras.webp', imagenAlt: 'Embarcaciones frente a la playa de Canasvieiras',
    salida: {
      ...brasilComun,
      fechas: ['2027-01-11', '2027-01-25'],
      duracion: '7 noches',
      precioAnterior: 1420000,
      precios: [{ monto: 1280000 }],
      contado: '10% de descuento pagando en efectivo contado, en habitación doble y triple.',
      tarifas: [
        {
          hotel: 'Hotel San Diego', categoria: '3 estrellas', url: 'https://maps.app.goo.gl/HMW3L5qJTnSNCTtz8',
          nota: 'Céntrico, a 300 m de la playa.',
          items: [
            { nombre: 'Para 2 personas', monto: 1420000 },
            { nombre: 'Para 3 personas', monto: 1190000 },
            { nombre: 'Para 4 personas', monto: 1085000 },
            { nombre: 'Para 5 personas', monto: 980000 },
          ],
        },
      ],
    },
  },
  {
    id: 'bariloche-enero', nombre: 'Bariloche', lugar: 'Río Negro · Argentina',
    region: 'argentina', tipos: ['montana', 'naturaleza'],
    descripcion: '6 noches en hotel 3 estrellas con desayunos y cenas, viajando en micro desde La Rioja.',
    imagen: '/destinos/bariloche.webp', imagenAlt: 'Lagos y montañas de Bariloche desde el Cerro Campanario',
    salida: {
      fechas: ['2027-01-17'],
      duracion: '6 noches',
      sale: 'Terminal de Ómnibus',
      ascenso: ['La Rioja'],
      precioAnterior: 1250000,
      precios: [{ nombre: 'Base de 2 a 3 personas', monto: 1190000 }],
      notaPrecios: 'Precio por persona, según la base o la habitación.',
      adicionales: [{ nombre: 'Butaca cama estándar', monto: 25000 }],
      ninos: [
        {
          nombre: 'De 0 a 4 años', monto: 50000,
          nota: 'Solo abonan seguros: viajan sin butaca ni hotel y duermen con los adultos.',
        },
        {
          nombre: 'Con todos los servicios (butaca semicama, hotel, comidas y seguros)', monto: 950000,
          nota: 'A partir de los 5 años es obligatorio.',
        },
      ],
      incluye: [
        'Pasajes de ida y vuelta en micro (butaca semicama)',
        '6 noches en hotel 3 estrellas',
        'Desayunos y cenas',
        'Asistencia médica de emergencia',
        'Acompañamiento permanente de coordinador/a',
      ],
      hotel: { nombre: 'Hotel Plaza (3 estrellas)' },
      condiciones: ['Todo niño debe compartir habitación con 2 adultos responsables.'],
    },
  },
  {
    id: 'iguazu-enero', nombre: 'Cataratas del Iguazú', lugar: 'Misiones · Argentina',
    region: 'argentina', tipos: ['naturaleza'],
    descripcion: '5 noches en hotel 3 estrellas céntrico, con visitas y guía locales incluidas.',
    imagen: '/destinos/iguazu.webp', imagenAlt: 'Cataratas del Iguazú vistas desde el lado argentino',
    salida: {
      fechas: ['2027-01-21'],
      duracion: '5 noches',
      sale: 'Salida 6:30 hs desde la Terminal de Ómnibus de La Rioja',
      ascenso: ['La Rioja', 'Catamarca', 'Santiago del Estero'],
      precioAnterior: 790000,
      precios: [{ nombre: 'Butaca cama, habitación o base doble o triple', monto: 725000 }],
      notaPrecios: 'Precio por persona. Válido para pagos por transferencia y en efectivo contado.',
      promos: ['Promo familias y amigos: $700.000 por persona, para grupos armados de 4 o más personas.'],
      adicionales: [{ nombre: 'Embarque en Chilecito', monto: 60000 }],
      incluye: [
        'Pasajes de ida y vuelta en coche cama',
        '5 noches en hotel 3 estrellas céntrico',
        'Desayunos y cenas buffet',
        'Asistencia de emergencia médica',
        'Acompañamiento permanente de coordinador/a',
        'Visitas con traslados y guía locales',
      ],
      visitas: [
        'Parque Iguazú, lado argentino',
        'Parque Iguazú, lado brasileño, con Aquarium o Parque de las Aves',
        'Minas de Wanda',
        'Ruinas de San Ignacio',
        'Reserva Natural Guaraní',
        'Triple frontera (con posibilidad de hacer catamarán, opcional)',
      ],
      opcionales: [
        'Paraguay: tour de compras en Ciudad del Este, con almuerzo en Foz y luego shopping.',
        'Catamarán en la triple frontera.',
      ],
      hotel: {
        nombre: 'Hotel Gran Latino (3 estrellas)',
        url: 'https://www.instagram.com/p/DXHQY0bkXwB/', enlace: 'ver en Instagram',
      },
      condiciones: ['El embarque en Chilecito se confirma con un grupo mínimo de 15 personas.'],
    },
  },
  {
    ...marDelPlata,
    id: 'mar-del-plata-23',
    descripcion: '7 noches en micro desde La Rioja, con hotel 2 o 3 estrellas, desayunos y cenas.',
    salida: {
      ...marDelPlataComun,
      fechas: ['2027-01-23'],
      duracion: '7 noches',
      precioAnterior: 825000,
      precios: [{ monto: 742500 }],
      contado: '10% de descuento pagando en efectivo contado (excepto la habitación séxtuple, que abona en base 5 con uno liberado).',
      tarifas: [
        {
          hotel: 'Hotel Garden', categoria: '3 estrellas', url: 'https://maps.app.goo.gl/8fePNLQ5jv7ytAoZA',
          items: [
            { nombre: 'Habitación de 2', monto: 825000 },
            { nombre: 'Habitación de 3', monto: 765000 },
            { nombre: 'Departamento de 4', monto: 730000 },
            { nombre: 'Departamento de 5', monto: 715000 },
          ],
        },
        {
          hotel: 'Hotel Il Sole', categoria: '2 estrellas', url: 'https://maps.app.goo.gl/axXRd1ZEhFFSeewYA',
          items: [
            { nombre: 'Habitación de 2', monto: 740000 },
            { nombre: 'Habitación de 3', monto: 715000 },
            { nombre: 'Habitación de 4', monto: 695000 },
          ],
        },
      ],
      incluye: [
        'Pasajes de ida y vuelta en micro (butaca semicama)',
        '7 noches en hotel 2 o 3 estrellas',
        'Desayunos y cenas',
        'Asistencia médica de emergencia',
        'Acompañamiento permanente de coordinador/a',
      ],
    },
  },
  {
    id: 'la-serena-febrero', nombre: 'La Serena', lugar: 'Coquimbo · Chile',
    region: 'sudamerica', tipos: ['playa'],
    descripcion: '5 noches en hotel 3 estrellas con desayunos, viajando en coche cama.',
    salida: {
      fechas: ['2027-02-13'],
      duracion: '5 noches',
      sale: 'Terminal de Ómnibus, 12 hs',
      ascenso: ['La Rioja', 'San Juan', 'Mendoza'],
      precios: [{ nombre: 'Butaca cama estándar', monto: 920000 }],
      notaPrecios: 'Precios por persona, en base a habitación para dos o tres.',
      adicionales: [{ nombre: 'Butaca frontal o de primera fila', monto: 10000 }],
      incluye: [
        'Pasajes de ida y vuelta en coche cama',
        '5 noches en hotel 3 estrellas',
        'Desayunos',
        'Asistencia médica de emergencia',
        'Acompañamiento permanente de coordinador/a',
      ],
    },
  },
  {
    ...termasDestino,
    id: 'termas-abril',
    descripcion: '3 noches en hotel céntrico con pensión completa y bebidas en todas las comidas.',
    salida: {
      ...termasSalida,
      fechas: ['2027-04-05'], hasta: '2027-04-09',
      duracion: '4 días / 3 noches',
      precios: [{ nombre: 'Contado efectivo', monto: 430000 }],
      notaPrecios: 'Precio por persona.',
      financiacion: [
        {
          tarjeta: 'Tarjeta Naranja',
          planes: [
            { nombre: 'Plan Zeta, 3 cuotas de', monto: 175000 },
            { nombre: '5 cuotas de', monto: 110000 },
          ],
        },
        {
          tarjeta: 'Tarjeta del Banco Rioja',
          planes: [
            { nombre: '3 cuotas de', monto: 165000 },
            { nombre: '4 cuotas de', monto: 127000 },
          ],
        },
      ],
      incluye: [
        'Pasajes de ida y vuelta en bus mix',
        '3 noches en hotel céntrico',
        'Desayuno, almuerzo y cena con bebidas en todas las comidas (pensión completísima)',
        'Asistencia al viajero',
        'Acompañamiento permanente',
        'City tour en la ciudad',
      ],
    },
  },
  {
    ...termasDestino,
    id: 'termas-junio',
    descripcion: '4 noches en hotel céntrico con pensión completa y bebidas en todas las comidas.',
    salida: {
      ...termasSalida,
      fechas: ['2027-06-16'], hasta: '2027-06-21',
      duracion: '4 noches / 5 días',
      precios: [{ nombre: 'Contado efectivo', monto: 485000 }],
      notaPrecios: 'Precio por persona.',
      financiacion: [
        {
          tarjeta: 'Tarjeta Naranja',
          planes: [
            { nombre: 'Plan Zeta, 3 cuotas de', monto: 192250 },
            { nombre: '5 cuotas de', monto: 125000 },
          ],
        },
        {
          tarjeta: 'Tarjeta del Banco Rioja',
          planes: [
            { nombre: '3 cuotas de', monto: 186000 },
            { nombre: '4 cuotas de', monto: 143100 },
          ],
        },
      ],
      incluye: [
        'Pasajes de ida y vuelta en bus mix',
        '4 noches en hotel céntrico',
        'Desayuno, almuerzo y cena con bebidas en todas las comidas (pensión completísima)',
        'Asistencia al viajero',
        'Acompañamiento permanente',
        'City tour en la ciudad',
      ],
    },
  },
]

export const moneda = new Intl.NumberFormat('es-AR', {
  style: 'currency', currency: 'ARS', maximumFractionDigits: 0,
}).format

export const precioDesde = (d) => Math.min(...d.salida.precios.map((p) => p.monto))

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]
const dia = (iso) => Number(iso.slice(8, 10))
const mesAnio = (iso) => `${MESES[Number(iso.slice(5, 7)) - 1]} de ${iso.slice(0, 4)}`

function formatearFecha(fechas, hasta) {
  if (hasta) return `${dia(fechas[0])} al ${dia(hasta)} de ${mesAnio(hasta)}`
  return `${fechas.map(dia).join(' o ')} de ${mesAnio(fechas[0])}`
}

export function salidasVigentes(hoy = new Date()) {
  const hoyISO = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Argentina/La_Rioja', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(hoy)

  return catalogo.flatMap((destino) => {
    const fechas = destino.salida.fechas.filter((f) => f >= hoyISO)
    if (!fechas.length) return []

    const fecha = formatearFecha(fechas, destino.salida.hasta)
    return [{ ...destino, salida: { ...destino.salida, fechas, fecha } }]
  }).sort((a, b) => a.salida.fechas[0].localeCompare(b.salida.fechas[0]))
}

export const destinos = salidasVigentes()
