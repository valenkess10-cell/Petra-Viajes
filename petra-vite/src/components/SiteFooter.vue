<script setup>
import { contacto, whatsappUrl } from '../data/contacto.js'

const anio = new Date().getFullYear()
const registro = contacto.registroComercio.replace(/-/g, '\u2011')
const correoPetra = `mailto:${contacto.email}`
const videoLlamada = whatsappUrl('Hola Petra! Quisiera coordinar una videollamada para hablar sobre un viaje. ¿Qué horarios tienen disponibles?')
const condiciones = `${correoPetra}?subject=${encodeURIComponent('Términos y condiciones de mi viaje')}`
const revocacion = `${correoPetra}?subject=${encodeURIComponent('Solicitud de arrepentimiento')}&body=${encodeURIComponent(
  'Hola Petra, solicito ejercer mi derecho de arrepentimiento.\r\n\r\nNombre:\r\nFecha de contratación:\r\nDestino o referencia de reserva, si la tengo:\r\n\r\nPor favor, confirmen la recepción de esta solicitud.',
)}`

const redes = [
  { texto: 'Instagram · viajes', href: contacto.instagramUrl },
  { texto: 'Instagram · La Rioja', href: contacto.instagramLRUrl },
  { texto: 'Facebook', href: contacto.facebookUrl },
  { texto: 'TikTok', href: contacto.tiktokUrl },
]
</script>

<template>
  <footer id="pie">
    <div class="wrap">
      <div class="foot-grid">
        <div class="foot-brand">
          <a href="#" aria-label="Petra Viajes y Turismo, ir al inicio">
            <img src="/logo-completo.svg" alt="" width="138" height="77" loading="lazy">
          </a>
          <p>Viajes nacionales e internacionales y turismo receptivo en La Rioja.</p>
        </div>

        <nav aria-labelledby="footer-petra">
          <h2 id="footer-petra">Petra Viajes</h2>
          <ul>
            <li><a class="prioridad" href="#nosotros">Quiénes somos</a></li>
            <li><a class="prioridad" href="#experiencias">Cómo reservar</a></li>
            <li><a href="#destinos">Salidas grupales</a></li>
            <li><a href="#armar">Armá tu viaje</a></li>
          </ul>
        </nav>

        <div>
          <h2>Contacto</h2>
          <a class="accion" :href="videoLlamada" target="_blank" rel="noopener">
            <span>Coordiná una videollamada<small>Por WhatsApp</small></span>
            <span aria-hidden="true">↗</span>
          </a>
          <address>
            <a :href="whatsappUrl()" target="_blank" rel="noopener">WhatsApp {{ contacto.whatsappVisible }}</a>
            <a :href="`tel:${contacto.telefono}`">Llamanos</a>
            <a :href="correoPetra">{{ contacto.email }}</a>
            <span>{{ contacto.direccion }}</span>
          </address>
        </div>

        <div>
          <h2>Seguinos</h2>
          <ul>
            <li v-for="red in redes" :key="red.href">
              <a :href="red.href" target="_blank" rel="noopener">{{ red.texto }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="foot-legal">
        <div>
          <h2>Información de la agencia</h2>
          <ul class="registros">
            <li>{{ contacto.legajo }}</li>
            <li>{{ registro }}</li>
          </ul>
          <ul class="defensa">
            <li><a href="https://www.argentina.gob.ar/servicio/iniciar-un-reclamo-ante-defensa-del-consumidor" target="_blank" rel="noopener">Defensa del Consumidor · Nación</a></li>
            <li><a href="https://larioja.gob.ar/defensa-al-consumidor/" target="_blank" rel="noopener">Defensa del Consumidor · La Rioja</a></li>
          </ul>
        </div>

        <div>
          <h2>Condiciones y solicitudes</h2>
          <p><a class="prioridad" :href="condiciones">Solicitar términos y condiciones</a></p>
          <a class="accion arrepentimiento" :href="revocacion" aria-describedby="arrepentimiento-ayuda">
            <span>Botón de arrepentimiento</span><span aria-hidden="true">→</span>
          </a>
          <p id="arrepentimiento-ayuda" class="ayuda">Abre un correo para enviarle tu solicitud a Petra.</p>
        </div>
      </div>

      <p class="foot-bottom">© {{ anio }} Petra Viajes y Turismo. Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<style scoped>
footer{background:var(--navy-deep);color:#c7cbe2;padding:60px 0 24px;font-size:14px;}
.foot-grid{display:grid;grid-template-columns:1.1fr .9fr 1.35fr .8fr;gap:clamp(22px,4vw,56px);padding-bottom:34px;}
.foot-brand img{display:block;width:138px;height:auto;padding:7px 10px;background:var(--paper);border-radius:10px;}
.foot-brand p{margin-top:14px;max-width:225px;}
h2{font-family:var(--font-body);font-size:15px;font-weight:750;color:#fff;margin-bottom:12px;}
ul, address{list-style:none;display:grid;gap:8px;margin:0;padding:0;}
address{font-style:normal;overflow-wrap:anywhere;}
a[href]:hover,a[href]:focus-visible{color:#fff;text-decoration:underline;text-underline-offset:4px;}
.prioridad{color:#fff;font-weight:700;}
.accion{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  width:fit-content;max-width:100%;padding:9px 13px;margin-bottom:12px;
  border:1px solid #e19abf;border-radius:10px;background:rgba(217,36,133,.12);
  color:#fff;font-weight:700;
}
.accion small{display:block;color:#f5c4df;font-weight:600;}
.foot-legal{
  border-block:1px solid rgba(255,255,255,.18);
  display:grid;grid-template-columns:1fr 1fr;gap:26px 44px;padding:24px 0;
}
.registros{gap:4px;}
.defensa{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:10px;}
.defensa a,.foot-legal .prioridad{text-decoration:underline;text-underline-offset:4px;}
.arrepentimiento{margin:12px 0 4px;}
.ayuda,.foot-bottom{font-size:13px;}
.foot-bottom{padding-top:18px;}
@media (max-width:900px){
  .foot-grid{grid-template-columns:1fr 1fr;gap:28px 24px;}
}
@media (max-width:560px){
  footer{padding-top:38px;}
  .foot-grid,.foot-legal{grid-template-columns:1fr;gap:24px;}
  .foot-grid a:not(.accion),.foot-legal a:not(.accion){display:inline-block;padding-block:3px;}
}
</style>
