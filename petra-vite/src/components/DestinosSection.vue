<script setup>
import DestinoCard from './DestinoCard.vue'
import { destinos } from '../data/destinos.js'

const fotos = [
  ['Villa Gesell', 'VANT Vistas Aéreas', 'Villa_Gesell_-_panoramio_-_VANT_Vistas_Aéreas_(5).jpg', 'by/3.0'],
  ['Mar del Plata', 'Ezarate', 'PlayaVarese-ene2025-MDP.jpg', 'by-sa/4.0'],
  ['Bariloche', 'Bautista Da Costa Castro', 'Vista_panorámica_de_San_Carlos_de_Bariloche.jpg', 'by-sa/4.0'],
  ['Cataratas del Iguazú', 'Marek Ślusarczyk', '017_Iguazu_Falls_Argentina_side_-_Iguazú_National_Park_landscape.jpg', 'by/3.0'],
  ['Balneário Camboriú', 'HVL', 'Orla_da_Praia_Central,_Balneário_Camboriú_SC.JPG', 'by/4.0'],
  ['Canasvieiras', 'Amanda Likes', 'Escunas_em_Canasvieiras,_Florianopolis,_SC.jpg', 'by-sa/4.0'],
]
</script>

<template>
  <section id="destinos">
    <div class="wrap">
      <div class="section-head">
        <h2>Próximas salidas grupales</h2>
        <p v-if="destinos.length">Verano 2027 en Argentina y Brasil. Consultanos por disponibilidad.</p>
        <p v-else>Escribinos para conocer las próximas fechas o cotizar un viaje a medida.</p>
      </div>

      <template v-if="destinos.length">
        <div class="dest-grid">
          <DestinoCard v-for="destino in destinos" :key="destino.id" :destino="destino" />
        </div>
        <details class="creditos">
          <summary>Créditos de las fotos</summary>
          <p>Fotos de Wikimedia Commons, redimensionadas para la web y recortadas al mostrar.</p>
          <ul>
            <li v-for="[destino, autor, archivo, licencia] in fotos" :key="archivo">
              <a :href="'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(archivo)">{{ destino }} — {{ autor }}</a>
              · <a :href="'https://creativecommons.org/licenses/' + licencia + '/'">CC {{ licencia.replace('/', ' ').toUpperCase() }}</a>
            </li>
          </ul>
        </details>
      </template>
      <a v-else href="#contacto" class="btn btn-primary">Consultar por un viaje →</a>
    </div>
  </section>
</template>

<style scoped>
.dest-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;}
.creditos{margin-top:22px;font-size:14px;}
.creditos summary{cursor:pointer;}
.creditos p{margin-top:8px;}
.creditos ul{margin:8px 0 0 20px;}
.creditos a{text-decoration:underline;}
@media (max-width:900px){
  .dest-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
}
@media (max-width:600px){
  .dest-grid{grid-template-columns:1fr;}
}
</style>
