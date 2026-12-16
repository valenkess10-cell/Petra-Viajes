// Catálogo del planificador "Armá tu viaje".
// ⚠️ Son SUGERENCIAS: ajustá la lista a lo que Petra realmente vende. Para agregar un destino,
// copiá un bloque, cambiá el `id` (único, sin espacios) y completá los campos. No hay precios a propósito.
//
//   region  → una de las `id` de `regiones`
//   tipos   → una o más `id` de `tipos` (el primero define el dibujo de la tarjeta)

export const tipos = [
  { id: 'playa', nombre: 'Playa' },
  { id: 'montana', nombre: 'Montaña' },
  { id: 'ciudad', nombre: 'Ciudad' },
  { id: 'naturaleza', nombre: 'Naturaleza' },
  { id: 'cultura', nombre: 'Cultura e historia' },
]

export const regiones = [
  { id: 'larioja', nombre: 'La Rioja' },
  { id: 'argentina', nombre: 'Argentina' },
  { id: 'sudamerica', nombre: 'Sudamérica' },
  { id: 'caribe', nombre: 'Caribe y Norteamérica' },
  { id: 'europa', nombre: 'Europa' },
]

// Los destinos con `salida` son salidas grupales con fecha fija: muestran precio y detalle, y se
// OCULTAN SOLOS después de `fechaISO`. Para cargar otra salida, copiá el bloque de Villa Gesell.
const catalogo = [
  // ---------- Salidas grupales desde La Rioja ----------
  {
    id: 'villa-gesell-enero', nombre: 'Villa Gesell', lugar: 'Buenos Aires · Argentina',
    region: 'argentina', tipos: ['playa'],
    descripcion: '8 días y 6 noches en micro desde La Rioja, con hotel 3 estrellas, desayunos y cenas.',
    imagen: '/destinos/villa-gesell.jpg',
    imagenAlt: 'Costa de Villa Gesell con el mar al fondo',
    salida: {
      fechaISO: '2027-01-03',
      fecha: '3 de enero de 2027',
      fechaCorta: '3 de enero',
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

  // ---------- La Rioja (turismo receptivo) ----------
  {
    id: 'talampaya', nombre: 'Parque Nacional Talampaya', lugar: 'La Rioja · Argentina',
    region: 'larioja', tipos: ['naturaleza', 'cultura'],
    descripcion: 'Cañones de arenisca roja, petroglifos y un paisaje declarado Patrimonio de la Humanidad.',
  },
  {
    id: 'cuesta-de-miranda', nombre: 'Cuesta de Miranda', lugar: 'La Rioja · Argentina',
    region: 'larioja', tipos: ['montana', 'naturaleza'],
    descripcion: 'Un camino de montaña entre cerros de colores, ideal para recorrer con paradas y fotos.',
  },
  {
    id: 'chilecito', nombre: 'Chilecito y Famatina', lugar: 'La Rioja · Argentina',
    region: 'larioja', tipos: ['montana', 'cultura'],
    descripcion: 'Cable Carril histórico, bodegas y la ruta al pie del cordón del Famatina.',
  },
  {
    id: 'laguna-brava', nombre: 'Laguna Brava', lugar: 'La Rioja · Argentina',
    region: 'larioja', tipos: ['naturaleza', 'montana'],
    descripcion: 'Laguna de altura a más de 4.000 metros, rodeada de volcanes y vicuñas.',
  },

  // ---------- Argentina ----------
  {
    id: 'bariloche', nombre: 'San Carlos de Bariloche', lugar: 'Río Negro · Argentina',
    region: 'argentina', tipos: ['montana', 'naturaleza'],
    descripcion: 'Lagos, bosques y cerros, con esquí en invierno y trekking el resto del año.',
  },
  {
    id: 'calafate', nombre: 'El Calafate', lugar: 'Santa Cruz · Argentina',
    region: 'argentina', tipos: ['naturaleza', 'montana'],
    descripcion: 'El glaciar Perito Moreno y los paisajes del Parque Nacional Los Glaciares.',
  },
  {
    id: 'ushuaia', nombre: 'Ushuaia', lugar: 'Tierra del Fuego · Argentina',
    region: 'argentina', tipos: ['naturaleza', 'ciudad'],
    descripcion: 'La ciudad del fin del mundo: Canal Beagle, bosques y glaciares.',
  },
  {
    id: 'salta-jujuy', nombre: 'Salta y Jujuy', lugar: 'Noroeste · Argentina',
    region: 'argentina', tipos: ['cultura', 'montana'],
    descripcion: 'Quebrada de Humahuaca, Cafayate y Salinas Grandes, con pueblos y colores únicos.',
  },
  {
    id: 'iguazu', nombre: 'Cataratas del Iguazú', lugar: 'Misiones · Argentina',
    region: 'argentina', tipos: ['naturaleza'],
    descripcion: 'Las cataratas rodeadas de selva, con pasarelas para verlas de cerca.',
  },
  {
    id: 'mendoza', nombre: 'Mendoza', lugar: 'Cuyo · Argentina',
    region: 'argentina', tipos: ['montana', 'cultura'],
    descripcion: 'Bodegas, vinos de altura y excursiones por la cordillera.',
  },
  {
    id: 'costa-atlantica', nombre: 'Costa Atlántica', lugar: 'Buenos Aires · Argentina',
    region: 'argentina', tipos: ['playa'],
    descripcion: 'Mar del Plata, Pinamar y Villa Gesell: playa, paseos y escapadas de fin de semana.',
  },
  {
    id: 'valdes', nombre: 'Península Valdés', lugar: 'Chubut · Argentina',
    region: 'argentina', tipos: ['naturaleza'],
    descripcion: 'Fauna marina y costa patagónica, con avistajes según la temporada.',
  },

  // ---------- Sudamérica ----------
  {
    id: 'rio', nombre: 'Río de Janeiro', lugar: 'Brasil',
    region: 'sudamerica', tipos: ['playa', 'ciudad'],
    descripcion: 'Copacabana, Ipanema y el Cristo Redentor en una misma escapada.',
  },
  {
    id: 'florianopolis', nombre: 'Florianópolis', lugar: 'Brasil',
    region: 'sudamerica', tipos: ['playa'],
    descripcion: 'Decenas de playas en una isla, algunas tranquilas y otras con mucha vida.',
  },
  {
    id: 'porto-de-galinhas', nombre: 'Porto de Galinhas', lugar: 'Pernambuco · Brasil',
    region: 'sudamerica', tipos: ['playa'],
    descripcion: 'Piletas naturales de arrecife y aguas cálidas para hacer snorkel.',
  },
  {
    id: 'cusco', nombre: 'Cusco y Machu Picchu', lugar: 'Perú',
    region: 'sudamerica', tipos: ['cultura', 'montana'],
    descripcion: 'Ciudad inca, Valle Sagrado y la ciudadela de Machu Picchu.',
  },
  {
    id: 'cartagena', nombre: 'Cartagena de Indias', lugar: 'Colombia',
    region: 'sudamerica', tipos: ['playa', 'cultura'],
    descripcion: 'Ciudad colonial amurallada, con playas e islas muy cerca.',
  },
  {
    id: 'punta-del-este', nombre: 'Punta del Este', lugar: 'Uruguay',
    region: 'sudamerica', tipos: ['playa', 'ciudad'],
    descripcion: 'Playas, puerto y vida nocturna a poca distancia de Argentina.',
  },
  {
    id: 'santiago', nombre: 'Santiago de Chile', lugar: 'Chile',
    region: 'sudamerica', tipos: ['ciudad', 'montana'],
    descripcion: 'Una capital con la cordillera a la vista y centros de esquí en invierno.',
  },

  // ---------- Caribe y Norteamérica ----------
  {
    id: 'punta-cana', nombre: 'Punta Cana', lugar: 'República Dominicana',
    region: 'caribe', tipos: ['playa'],
    descripcion: 'Playas de arena blanca y resorts con todo incluido.',
  },
  {
    id: 'cancun', nombre: 'Cancún y Riviera Maya', lugar: 'México',
    region: 'caribe', tipos: ['playa', 'cultura'],
    descripcion: 'Mar turquesa y ruinas mayas como Chichén Itzá y Tulum.',
  },
  {
    id: 'miami', nombre: 'Miami', lugar: 'Florida · Estados Unidos',
    region: 'caribe', tipos: ['playa', 'ciudad'],
    descripcion: 'Playas y compras, fácil de combinar con otras ciudades.',
  },
  {
    id: 'nueva-york', nombre: 'Nueva York', lugar: 'Estados Unidos',
    region: 'caribe', tipos: ['ciudad'],
    descripcion: 'Museos, Broadway y barrios para caminar durante días.',
  },

  // ---------- Europa ----------
  {
    id: 'madrid-barcelona', nombre: 'Madrid y Barcelona', lugar: 'España',
    region: 'europa', tipos: ['ciudad', 'cultura'],
    descripcion: 'Arte, tapas y la arquitectura de Gaudí, en dos ciudades conectadas por tren.',
  },
  {
    id: 'roma', nombre: 'Roma', lugar: 'Italia',
    region: 'europa', tipos: ['cultura', 'ciudad'],
    descripcion: 'Coliseo, Vaticano y plazas para recorrer a pie.',
  },
  {
    id: 'paris', nombre: 'París', lugar: 'Francia',
    region: 'europa', tipos: ['ciudad', 'cultura'],
    descripcion: 'Torre Eiffel, Louvre y paseos a la orilla del Sena.',
  },
  {
    id: 'lisboa', nombre: 'Lisboa y Algarve', lugar: 'Portugal',
    region: 'europa', tipos: ['ciudad', 'playa'],
    descripcion: 'Una ciudad de colinas y tranvías, más acantilados y playas al sur.',
  },
  {
    id: 'santorini', nombre: 'Santorini y Atenas', lugar: 'Grecia',
    region: 'europa', tipos: ['playa', 'cultura'],
    descripcion: 'Atardeceres en las islas y el Partenón en Atenas.',
  },
  {
    id: 'alpes', nombre: 'Alpes suizos', lugar: 'Suiza',
    region: 'europa', tipos: ['montana', 'naturaleza'],
    descripcion: 'Trenes panorámicos, lagos y pueblos de montaña.',
  },
  {
    id: 'amalfi', nombre: 'Costa Amalfitana', lugar: 'Italia',
    region: 'europa', tipos: ['playa', 'cultura'],
    descripcion: 'Pueblos sobre los acantilados, como Positano y Amalfi, con el mar de fondo.',
  },
]

// Fecha de hoy en formato AAAA-MM-DD (hora local). Una salida se muestra hasta el día de la fecha, inclusive.
const hoy = new Date()
const hoyISO = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`

export const destinos = catalogo.filter((d) => !d.salida || d.salida.fechaISO >= hoyISO)
