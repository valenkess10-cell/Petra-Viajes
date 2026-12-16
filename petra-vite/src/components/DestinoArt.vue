<script setup>
// Dibujo de cada tarjeta del planificador. Cambia según el tipo de viaje y se pinta con la paleta de Petra.
import { computed } from 'vue'

const props = defineProps({
  tipo: { type: String, default: 'ciudad' }, // playa | montana | ciudad | naturaleza | cultura
  tono: { type: String, default: 'navy' },   // navy | magenta | azul
})

const paletas = {
  navy:    { bg: '#121d45', mid: '#23357c', soft: '#3a4b8f', acc: '#f2a9c9' },
  magenta: { bg: '#8c1a54', mid: '#b3256d', soft: '#d92485', acc: '#f3d9e6' },
  azul:    { bg: '#23357c', mid: '#3a4b8f', soft: '#5a6bb0', acc: '#f2a9c9' },
}
const c = computed(() => paletas[props.tono] || paletas.navy)
</script>

<template>
  <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="400" height="200" :fill="c.bg" />

    <!-- Playa: sol, mar con olas y una palmera -->
    <g v-if="tipo === 'playa'">
      <circle cx="300" cy="70" r="30" :fill="c.acc" opacity="0.9" />
      <rect y="120" width="400" height="80" :fill="c.mid" />
      <path d="M0 140 Q25 130 50 140 T100 140 T150 140 T200 140 T250 140 T300 140 T350 140 T400 140" :stroke="c.acc" stroke-width="2" fill="none" opacity="0.55" />
      <path d="M0 165 Q25 155 50 165 T100 165 T150 165 T200 165 T250 165 T300 165 T350 165 T400 165" :stroke="c.soft" stroke-width="2.5" fill="none" />
      <path d="M70 125 L72 55" :stroke="c.acc" stroke-width="4" stroke-linecap="round" />
      <path d="M72 55 Q50 38 28 56 M72 55 Q96 36 118 54 M72 55 Q60 70 44 74 M72 55 Q86 68 102 72" :stroke="c.acc" stroke-width="4" fill="none" stroke-linecap="round" />
    </g>

    <!-- Montaña: picos en capas -->
    <g v-else-if="tipo === 'montana'">
      <circle cx="320" cy="48" r="22" :fill="c.acc" opacity="0.9" />
      <path d="M0 150 L70 80 L120 125 L185 40 L245 115 L300 75 L360 130 L400 100 L400 200 L0 200 Z" :fill="c.mid" />
      <path d="M0 175 L90 120 L150 160 L225 100 L285 150 L345 118 L400 160 L400 200 L0 200 Z" :fill="c.soft" opacity="0.85" />
      <path d="M185 40 L165 70 L178 66 L185 76 L194 64 L206 70 Z" :fill="c.acc" opacity="0.85" />
    </g>

    <!-- Naturaleza: bosque y luna -->
    <g v-else-if="tipo === 'naturaleza'">
      <circle cx="320" cy="50" r="20" :fill="c.acc" opacity="0.85" />
      <path d="M0 170 Q100 140 200 165 T400 150 L400 200 L0 200 Z" :fill="c.mid" />
      <g :fill="c.soft">
        <path d="M40 170 L70 90 L100 170 Z" />
        <path d="M95 175 L130 70 L165 175 Z" />
        <path d="M225 175 L255 95 L285 175 Z" />
        <path d="M280 180 L318 80 L356 180 Z" />
      </g>
      <g :fill="c.acc" opacity="0.8">
        <path d="M130 70 L118 100 L142 100 Z" />
        <path d="M318 80 L305 112 L331 112 Z" />
      </g>
    </g>

    <!-- Cultura: arcos y columnas -->
    <g v-else-if="tipo === 'cultura'">
      <circle cx="335" cy="45" r="20" :fill="c.acc" opacity="0.8" />
      <rect y="170" width="400" height="30" :fill="c.mid" />
      <g :fill="c.soft">
        <path d="M30 170 V105 a35 35 0 0 1 70 0 V170 Z" />
        <path d="M120 170 V105 a35 35 0 0 1 70 0 V170 Z" />
        <path d="M210 170 V105 a35 35 0 0 1 70 0 V170 Z" />
      </g>
      <g :fill="c.bg">
        <path d="M48 170 V112 a17 17 0 0 1 34 0 V170 Z" />
        <path d="M138 170 V112 a17 17 0 0 1 34 0 V170 Z" />
        <path d="M228 170 V112 a17 17 0 0 1 34 0 V170 Z" />
      </g>
      <rect x="300" y="90" width="12" height="80" :fill="c.acc" opacity="0.85" />
      <rect x="326" y="90" width="12" height="80" :fill="c.acc" opacity="0.85" />
      <rect x="296" y="82" width="46" height="8" :fill="c.acc" opacity="0.85" />
    </g>

    <!-- Ciudad: edificios -->
    <g v-else>
      <circle cx="335" cy="45" r="18" :fill="c.acc" opacity="0.5" />
      <rect y="175" width="400" height="25" :fill="c.mid" />
      <rect x="25" y="105" width="42" height="70" :fill="c.soft" />
      <rect x="80" y="75" width="48" height="100" :fill="c.soft" />
      <rect x="140" y="120" width="34" height="55" :fill="c.soft" />
      <rect x="188" y="55" width="50" height="120" :fill="c.acc" opacity="0.85" />
      <rect x="250" y="95" width="44" height="80" :fill="c.soft" />
      <rect x="306" y="125" width="34" height="50" :fill="c.soft" />
      <rect x="350" y="110" width="28" height="65" :fill="c.mid" />
    </g>
  </svg>
</template>
