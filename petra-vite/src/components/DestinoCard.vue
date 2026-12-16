<script setup>
import { moneda, precioDesde } from '../data/destinos.js'
import { whatsappUrl } from '../data/contacto.js'

defineProps({ destino: { type: Object, required: true } })
</script>

<template>
  <article class="dest-card">
    <img v-if="destino.imagen" :src="destino.imagen" :alt="destino.imagenAlt" width="1080" height="608" loading="lazy">
    <div v-else class="sin-foto" role="img" :aria-label="destino.nombre"></div>
    <div class="dest-body">
      <p class="place">{{ destino.lugar }}</p>
      <h3>{{ destino.nombre }}</h3>
      <p>{{ destino.salida.fecha }}</p>
      <p class="price">
        <span v-if="destino.salida.precios.length > 1">Desde </span>
        <strong>{{ moneda(precioDesde(destino)) }}</strong>
        <del v-if="destino.salida.precioAnterior">{{ moneda(destino.salida.precioAnterior) }}</del>
      </p>
      <a
        :href="whatsappUrl(`Hola Petra! Quiero consultar por ${destino.nombre} (${destino.salida.fecha}).`)"
        target="_blank" rel="noopener"
        :aria-label="`Consultar por ${destino.nombre} (${destino.salida.fecha}) por WhatsApp`"
      >Consultar por WhatsApp →</a>
    </div>
  </article>
</template>

<style scoped>
.dest-card{height:100%;background:var(--navy-deep);border-radius:18px;overflow:hidden;color:#fff;}
img,.sin-foto{width:100%;height:auto;aspect-ratio:16 / 9;object-fit:cover;display:block;}
.sin-foto{background:linear-gradient(135deg,#121d45,var(--magenta));}
.dest-body{padding:20px 24px 24px;}
.place{font-size:13px;color:var(--magenta-tint);font-weight:700;}
h3{font-size:22px;color:inherit;margin:4px 0;}
.price{margin:10px 0 14px;color:#f0b9d1;}
del{margin-left:8px;font-size:13px;color:#c7cbe2;}
a{color:inherit;text-decoration:underline;text-underline-offset:4px;font-size:14px;font-weight:700;display:inline-flex;align-items:center;min-height:44px;}
</style>
