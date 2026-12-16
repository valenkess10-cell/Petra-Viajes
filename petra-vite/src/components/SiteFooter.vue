<script setup>
import BrandLogo from './BrandLogo.vue'
import { contacto, whatsappUrl } from '../data/contacto.js'

const anio = new Date().getFullYear()
// Guiones sin corte, para que el número de registro no se parta en dos renglones
const registro = contacto.registroComercio.replace(/-/g, '\u2011')

const columnas = [
  {
    titulo: 'Explorar',
    links: [
      { texto: 'Destinos', href: '#destinos' },
      { texto: 'Armá tu viaje', href: '#armar' },
      { texto: 'Experiencias', href: '#experiencias' },
      { texto: 'Nosotros', href: '#nosotros' },
      { texto: 'Cotizar viaje', href: '#contacto' },
    ],
  },
  {
    titulo: 'Contacto',
    links: [
      { texto: contacto.email, href: `mailto:${contacto.email}` },
      { texto: contacto.telefonoVisible, href: `tel:${contacto.telefono}` },
      { texto: contacto.direccion }, // sin href: se muestra como texto
    ],
  },
  {
    titulo: 'Seguinos',
    links: [
      { texto: 'Instagram · viajes', href: contacto.instagramUrl, externo: true },
      { texto: 'Instagram · La Rioja', href: contacto.instagramLRUrl, externo: true },
      { texto: 'Facebook', href: contacto.facebookUrl, externo: true },
      { texto: 'TikTok', href: contacto.tiktokUrl, externo: true },
      { texto: 'WhatsApp', href: whatsappUrl(), externo: true },
    ],
  },
]
</script>

<template>
  <footer>
    <div class="wrap">
      <div class="foot-grid">
        <div class="foot-brand">
          <BrandLogo light />
          <p>Agencia de viajes de La Rioja. Viajes nacionales e internacionales, y turismo receptivo en la provincia.</p>
        </div>

        <div v-for="columna in columnas" :key="columna.titulo">
          <h4>{{ columna.titulo }}</h4>
          <ul>
            <li v-for="link in columna.links" :key="link.texto">
              <a v-if="link.href" :href="link.href" :target="link.externo ? '_blank' : undefined" :rel="link.externo ? 'noopener' : undefined">{{ link.texto }}</a>
              <span v-else>{{ link.texto }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="foot-bottom">
        <span>© {{ anio }} Petra Viajes y Turismo. Todos los derechos reservados.</span>
        <span class="legal"><span>{{ contacto.legajo }}</span><span>{{ registro }}</span></span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer{background:var(--navy-deep); color:#c7cbe2; padding:72px 0 32px;}
.foot-grid{
  display:grid; grid-template-columns:1.4fr 1fr 1fr 1fr; gap:40px;
  padding-bottom:48px; border-bottom:1px solid rgba(255,255,255,0.12);
}
.foot-brand p{margin-top:16px; font-size:14px; color:#9ba0c2; max-width:280px;}
footer h4{font-family:var(--font-display); font-stretch:112%; font-size:13px; letter-spacing:0.04em; color:#fff; margin-bottom:16px; font-weight:700;}
footer ul{list-style:none; display:flex; flex-direction:column; gap:10px;}
footer ul a, footer ul span{font-size:14px; color:#aeb2ce;}
footer ul a{transition:color .2s ease;}
footer ul a:hover{color:#fff;}
.foot-bottom{
  display:flex; justify-content:space-between; align-items:center;
  padding-top:28px; font-size:13px; color:#7d81a3; flex-wrap:wrap; gap:12px;
}

@media (max-width:900px){
  .foot-grid{grid-template-columns:1fr 1fr;}
}
.legal{display:flex; flex-direction:column; gap:2px; text-align:right;}

@media (max-width:560px){
  footer{padding:56px 0 28px;}
  .foot-grid{grid-template-columns:1fr; gap:32px; padding-bottom:36px;}
  footer ul{gap:0;}
  footer ul a, footer ul span{display:block; padding:9px 0;} /* zonas de toque más cómodas */
  .foot-bottom{flex-direction:column; align-items:flex-start;}
  .legal{text-align:left;}
}
</style>