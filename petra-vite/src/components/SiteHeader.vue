<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const enlaces = [
  { texto: 'Destinos', href: '#destinos' },
  { texto: 'Armá tu viaje', href: '#armar' },
  { texto: 'Experiencias', href: '#experiencias' },
  { texto: 'Nosotros', href: '#nosotros' },
  { texto: 'Contacto', href: '#contacto' },
]

// Menú desplegable para celular y tablet
const abierto = ref(false)
const botonMenu = ref(null)
let menuAmplio
const cerrar = () => (abierto.value = false)
function alTeclear(e) {
  if (e.key === 'Escape' && abierto.value) {
    cerrar()
    botonMenu.value?.focus()
  }
}
function alCambiarAncho(e) {
  if (e.matches) cerrar()
}

// Con el menú abierto, la página de atrás no se desplaza
watch(abierto, (v) => { document.body.style.overflow = v ? 'hidden' : '' })

onMounted(() => {
  window.addEventListener('keydown', alTeclear)
  menuAmplio = window.matchMedia('(width > 1050px)')
  menuAmplio.addEventListener('change', alCambiarAncho)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', alTeclear)
  menuAmplio?.removeEventListener('change', alCambiarAncho)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="site">
    <nav class="wrap" aria-label="Principal">
      <a href="#" class="marca" aria-label="Petra Viajes y Turismo, ir al inicio" @click="cerrar">
        <img src="/logo-completo.svg" alt="" width="116" height="65">
      </a>

      <ul class="links">
        <li v-for="enlace in enlaces" :key="enlace.href">
          <a :href="enlace.href">{{ enlace.texto }}</a>
        </li>
      </ul>

      <div class="acciones">
        <a href="#contacto" class="nav-cta" @click="cerrar">
          Cotizar <span class="largo">viaje</span><span class="flecha" aria-hidden="true">→</span>
        </a>
        <button
          ref="botonMenu" type="button" class="burger" :class="{ abierto }"
          :aria-expanded="abierto" aria-controls="menu-movil"
          :aria-label="abierto ? 'Cerrar menú' : 'Abrir menú'"
          @click="abierto = !abierto"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <div id="menu-movil" class="menu-movil" :class="{ abierto }">
      <ul>
        <li v-for="enlace in enlaces" :key="enlace.href">
          <a :href="enlace.href" @click="cerrar">{{ enlace.texto }}</a>
        </li>
      </ul>
      <a href="#contacto" class="btn btn-primary menu-cta" @click="cerrar">Cotizar viaje →</a>
    </div>
    <div v-if="abierto" class="velo" @click="cerrar"></div>
  </header>
</template>

<style scoped>
header.site{
  --nav-inset:clamp(20px, 4vw, 64px);
  position:sticky; top:0; z-index:50;
  background:rgba(250,249,245,.98);
  backdrop-filter:blur(10px);
  border-bottom:1px solid var(--line);
}
nav.wrap{
  display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);
  align-items:center; gap:24px; height:76px;
}
.marca{display:inline-flex; align-items:center; justify-self:start;}
.marca img{width:116px; height:auto;}
.links{list-style:none; display:flex; align-items:center; gap:4px; white-space:nowrap;}
.links a{
  display:block; padding:10px clamp(11px,1.45vw,21px); border-radius:8px;
  font-size:14.5px; font-weight:650; color:var(--navy-deep);
  transition:background .2s ease,color .2s ease;
}
.links a:hover,.links a:focus-visible{background:var(--magenta-tint);color:var(--magenta-deep);}

.acciones{display:flex; align-items:center; justify-self:end; gap:10px; white-space:nowrap;}
.nav-cta{
  display:inline-flex; align-items:center; gap:4px;
  background:#faeaf1; color:var(--magenta-deep);
  border:1px solid #efd3e1; border-radius:100px; padding:6px 7px 6px 16px;
  font-size:14px; font-weight:750; transition:background .2s ease,border-color .2s ease;
}
.nav-cta:hover{background:var(--magenta-tint);border-color:#dba4c1;}
.flecha{
  display:grid; place-items:center; width:29px; height:29px; border-radius:50%;
  margin-inline-start:7px; background:var(--magenta-deep); color:#fff; font-size:16px;
}

.burger{
  display:none; position:relative; width:44px; height:44px; border:1px solid var(--line); border-radius:12px;
  background:#fff; cursor:pointer;
}
.burger:hover,.burger.abierto{background:var(--magenta-tint);border-color:#efd3e1;}
.burger span{
  position:absolute; left:12px; right:12px; height:2px; border-radius:2px; background:var(--navy-deep);
  transition:transform .25s ease, opacity .2s ease;
}
.burger span:nth-child(1){top:15px;}
.burger span:nth-child(2){top:21px;}
.burger span:nth-child(3){top:27px;}
.burger.abierto span:nth-child(1){transform:translateY(6px) rotate(45deg);}
.burger.abierto span:nth-child(2){opacity:0;}
.burger.abierto span:nth-child(3){transform:translateY(-6px) rotate(-45deg);}

.menu-movil{
  display:none;
  position:absolute; top:calc(100% + 8px); right:var(--nav-inset); z-index:2;
  width:min(380px, calc(100% - 2 * var(--nav-inset)));
  background:var(--paper); border:1px solid var(--line); border-radius:16px;
  padding:6px 18px 16px;
  max-height:calc(100vh - 96px); max-height:calc(100dvh - 96px); overflow:auto;
  box-shadow:0 24px 40px -20px rgba(18,29,69,.35);
}
.menu-movil ul{list-style:none;}
.menu-movil li + li{border-top:1px solid var(--line);}
.menu-movil li a{display:block; padding:12px 8px; font-size:16px; font-weight:700; color:var(--navy-deep);}
.menu-movil li a:hover,.menu-movil li a:focus-visible{color:var(--magenta-deep);}
.menu-cta{display:flex; justify-content:center; width:100%; margin-top:14px;}
.velo{display:none; position:absolute; inset:100% 0 auto; height:calc(100vh - 76px); height:calc(100dvh - 76px); z-index:1; background:rgba(18,29,69,.45);}

@media (width <= 1050px){
  nav.wrap{grid-template-columns:1fr auto;gap:12px;}
  .links{display:none;}
  .burger,.menu-movil.abierto,.velo{display:block;}
}
@media (max-width:560px){
  .marca img{width:108px;}
  .nav-cta{padding-inline-start:13px;}
  .nav-cta .largo{display:none;}
}
@media (max-width:350px){
  .nav-cta{display:none;}
}
@media (prefers-reduced-motion: reduce){
  .burger span{transition:none;}
}
</style>
