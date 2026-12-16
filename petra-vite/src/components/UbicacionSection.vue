<script setup>
import { contacto } from '../data/contacto.js'

const destino = encodeURIComponent(contacto.direccion)
const mapa = `https://maps.google.com/maps?q=${destino}&z=16&output=embed`
const indicaciones = `https://www.google.com/maps/dir/?api=1&destination=${destino}`
</script>

<template>
  <section id="ubicacion" class="ubicacion" aria-labelledby="titulo-ubicacion">
    <div class="wrap">
      <div class="ubicacion-grid">
        <div class="ubicacion-datos">
          <h2 id="titulo-ubicacion">Dónde estamos</h2>
          <address>
            <strong>Oficina de Petra Viajes y Turismo</strong>
            <span>{{ contacto.direccion }}</span>
          </address>
          <div class="horarios">
            <h3>Horarios de atención</h3>
            <dl>
              <dt>Lunes a sábado</dt>
              <dd>Con cita previa</dd>
              <dt>Domingos</dt>
              <dd>Cerrado</dd>
            </dl>
          </div>
          <a :href="indicaciones" class="btn btn-primary" target="_blank" rel="noopener">
            Cómo llegar en Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <iframe
          :src="mapa"
          title="Mapa de la oficina de Petra Viajes y Turismo en La Rioja"
          width="720" height="360" loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ubicacion{background:var(--paper-2);scroll-margin-top:76px;}
.ubicacion-grid{
  display:grid;grid-template-columns:minmax(0, .85fr) minmax(0, 1.15fr);
  align-items:center;gap:clamp(24px,5vw,72px);
}
h2{color:var(--navy-deep);font-size:clamp(26px,3vw,38px);}
address{display:grid;gap:5px;margin:18px 0 16px;font-style:normal;color:var(--ink-soft);}
address strong{color:var(--ink);}
.horarios{margin:0 0 24px;}
.horarios h3{font-size:16px;color:var(--navy-deep);margin-bottom:6px;}
.horarios dl{display:grid;grid-template-columns:max-content 1fr;gap:4px 14px;color:var(--ink-soft);font-size:14px;}
.horarios dt{font-weight:650;color:var(--ink);}
.horarios dd{margin:0;}
iframe{
  display:block;width:100%;height:clamp(290px,34vw,385px);
  border:1px solid var(--line);border-radius:16px;background:var(--paper);
}
@media (max-width:760px){
  .ubicacion-grid{grid-template-columns:1fr;}
}
</style>
