<script setup>
import DestinoCard from './DestinoCard.vue'
import { destinos } from '../data/destinos.js'
</script>

<template>
  <section id="destinos">
    <div class="wrap">
      <div class="section-head">
        <h2>Próximas salidas grupales</h2>
        <p v-if="destinos.length">Salidas 2027 desde La Rioja. Consultanos por disponibilidad.</p>
        <p v-else>Escribinos para conocer las próximas fechas o cotizar un viaje a medida.</p>
      </div>

      <p v-if="destinos.length > 1" class="deslizar" aria-hidden="true">Deslizá para ver más salidas →</p>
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
.deslizar{display:none;}
/* Celular: las salidas se deslizan de costado en vez de apilarse en una columna enorme */
@media (max-width:600px){
  .deslizar{display:block; font-size:13.5px; font-weight:600; color:var(--ink-soft); margin:-8px 0 12px;}
  .dest-grid{
    grid-template-columns:none; grid-auto-flow:column; grid-auto-columns:84%;
    gap:14px; overflow-x:auto; overscroll-behavior-x:contain;
    scroll-snap-type:x mandatory; scroll-padding-inline:20px;
    margin-inline:-20px; padding:0 20px 8px; scrollbar-width:none;
  }
  .dest-grid::-webkit-scrollbar{display:none;}
  .dest-grid > *{scroll-snap-align:start;}
}
</style>
