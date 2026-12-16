export const tipos = [
  { id: 'playa', nombre: 'Playa' },
  { id: 'montana', nombre: 'Montaña' },
  { id: 'naturaleza', nombre: 'Naturaleza' },
]

export const regiones = [
  { id: 'larioja', nombre: 'La Rioja' },
  { id: 'argentina', nombre: 'Argentina' },
  { id: 'sudamerica', nombre: 'Sudamérica' },
  { id: 'caribe', nombre: 'Caribe y Norteamérica' },
  { id: 'europa', nombre: 'Europa' },
  { id: 'resto-del-mundo', nombre: 'Resto del mundo' },
]

const marDelPlata = {
  nombre: 'Mar del Plata', lugar: 'Buenos Aires · Argentina',
  region: 'argentina', tipos: ['playa'],
  imagen: '/destinos/mar-del-plata.webp', imagenAlt: 'Playa Varese en Mar del Plata',
}

// Salidas del catálogo de enero de 2027. Los detalles son opcionales.
const catalogo = [
  {
    id: 'villa-gesell-enero', nombre: 'Villa Gesell', lugar: 'Buenos Aires · Argentina',
    region: 'argentina', tipos: ['playa'],
    descripcion: '8 días y 6 noches en micro desde La Rioja, con hotel 3 estrellas, desayunos y cenas.',
    imagen: '/destinos/villa-gesell.webp',
    imagenAlt: 'Costa de Villa Gesell con el mar al fondo',
    salida: {
      dias: [3],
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
    salida: { dias: [3], precioAnterior: 740000, precios: [{ monto: 690000 }] },
  },
  {
    id: 'camboriu-enero', nombre: 'Balneário Camboriú', lugar: 'Santa Catarina · Brasil',
    region: 'sudamerica', tipos: ['playa'],
    imagen: '/destinos/camboriu.webp', imagenAlt: 'Praia Central de Balneário Camboriú',
    salida: { dias: [11, 25], precioAnterior: 1420000, precios: [{ monto: 1300000 }] },
  },
  {
    id: 'canasvieiras-enero', nombre: 'Canasvieiras', lugar: 'Florianópolis · Brasil',
    region: 'sudamerica', tipos: ['playa'],
    imagen: '/destinos/canasvieiras.webp', imagenAlt: 'Embarcaciones frente a la playa de Canasvieiras',
    salida: { dias: [11, 25], precioAnterior: 1420000, precios: [{ monto: 1280000 }] },
  },
  {
    id: 'bariloche-enero', nombre: 'Bariloche', lugar: 'Río Negro · Argentina',
    region: 'argentina', tipos: ['montana', 'naturaleza'],
    imagen: '/destinos/bariloche.webp', imagenAlt: 'Lagos y montañas de Bariloche desde el Cerro Campanario',
    salida: { dias: [17], precioAnterior: 1250000, precios: [{ monto: 1190000 }] },
  },
  {
    id: 'iguazu-enero', nombre: 'Cataratas del Iguazú', lugar: 'Misiones · Argentina',
    region: 'argentina', tipos: ['naturaleza'],
    imagen: '/destinos/iguazu.webp', imagenAlt: 'Cataratas del Iguazú vistas desde el lado argentino',
    salida: { dias: [21], sale: '6:30 h', precioAnterior: 790000, precios: [{ monto: 725000 }] },
  },
  {
    ...marDelPlata,
    id: 'mar-del-plata-23',
    salida: { dias: [23], sale: '12:00 h', precioAnterior: 825000, precios: [{ monto: 742500 }] },
  },
]

export const moneda = new Intl.NumberFormat('es-AR', {
  style: 'currency', currency: 'ARS', maximumFractionDigits: 0,
}).format

export const precioDesde = (d) => Math.min(...d.salida.precios.map((p) => p.monto))

export function salidasVigentes(hoy = new Date()) {
  const hoyISO = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Argentina/La_Rioja', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(hoy)

  return catalogo.flatMap((destino) => {
    const dias = destino.salida.dias.filter((dia) => `2027-01-${String(dia).padStart(2, '0')}` >= hoyISO)
    if (!dias.length) return []

    const fechaCorta = `${dias.join(' o ')} de enero`
    return [{ ...destino, salida: { ...destino.salida, fecha: `${fechaCorta} de 2027` } }]
  }).sort((a, b) => a.salida.fecha.localeCompare(b.salida.fecha, 'es-AR', { numeric: true }))
}

export const destinos = salidasVigentes()
