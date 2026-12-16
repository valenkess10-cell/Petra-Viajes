// Datos de contacto en UN solo lugar: la sección de contacto y el footer leen de acá.
export const contacto = {
  // Solo números, con código de país. En Argentina: 54 + 9 + código de área (sin 0) + número (sin 15).
  whatsapp: '5493804154805',
  whatsappVisible: '+54 9 3804 15-4805',

  // Viajes internacionales y nacionales emisivos
  instagram: 'petra.viajes',
  instagramUrl: 'https://www.instagram.com/petra.viajes/',
  // Viajes receptivos en La Rioja
  instagramLR: 'petra.viajes_lr',
  instagramLRUrl: 'https://www.instagram.com/petra.viajes_lr/',

  facebookUrl: 'https://www.facebook.com/Petra.viajes',
  tiktokUrl: 'https://www.tiktok.com/@Petra.viajes',

  email: 'petraviajesyturismo@gmail.com',

  telefono: '+5493804154805',
  telefonoVisible: '+54 9 3804 15-4805',

  direccion: 'Av. Monseñor Enrique Angelelli 1956, La Rioja, Argentina',

  legajo: 'RNAV Legajo 18.864',
  registroComercio: 'Registro Público de Comercio N.º C-023-0251-6-23',
}

// Arma el enlace de WhatsApp, con un mensaje ya escrito si se le pasa texto.
export const whatsappUrl = (texto = '') =>
  `https://wa.me/${contacto.whatsapp}` + (texto ? `?text=${encodeURIComponent(texto)}` : '')
