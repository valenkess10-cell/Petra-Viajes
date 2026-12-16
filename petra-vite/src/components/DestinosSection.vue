<script setup>
import DestinoCard from './DestinoCard.vue'
import { destinos } from '../data/destinos.js'
</script>

<template>
  <section id="destinos">
    <div class="wrap">
      <div class="section-head">
        <h2>Próximas salidas grupales</h2>
        <p v-if="destinos.length">Verano 2027 en Argentina y Brasil. Consultanos por disponibilidad.</p>
        <p v-else>Escribinos para conocer las próximas fechas o cotizar un viaje a medida.</p>
      </div>

      <div v-if="destinos.length" class="dest-grid">
        <DestinoCard v-for="destino in destinos" :key="destino.id" :destino="destino" />
      </div>
      <a v-else href="#contacto" class="btn btn-primary">Consultar por un viaje →</a>
    </div>
  </section>
</template>

<style scoped>
.dest-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;}
@media (max-width:900px){
  .dest-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
}
@media (max-width:600px){
  .dest-grid{grid-template-columns:1fr;}
}
</style>
