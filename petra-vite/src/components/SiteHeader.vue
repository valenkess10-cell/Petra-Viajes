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
        <img src="/logo-completo.svg" alt="" width="108" height="61">
      </a>

      <ul class="links">
        <li v-for="enlace in enlaces" :key="enlace.href">
          <a :href="enlace.href">{{ enlace.texto }}</a>
        </li>
      </ul>

      <div class="acciones">
        <a href="#contacto" class="nav-cta" @click="cerrar">
          <span class="largo">Cotizar viaje</span><span class="corto">Cotizar</span> →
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
  position:sticky; top:0; z-index:50;
  background:rgba(250,249,245,0.92);
  backdrop-filter:blur(10px);
  border-bottom:1px solid var(--line);
}
nav.wrap{
  display:flex; align-items:center; justify-content:space-between; gap:16px;
  height:76px;
}
.marca{display:inline-flex; flex:none; align-items:center;}
.marca img{width:108px; height:auto;}
.links{list-style:none; display:flex; align-items:center; gap:clamp(18px, 2.7vw, 36px); white-space:nowrap;}
.links a{font-size:14.5px; font-weight:600; color:var(--ink); position:relative; padding:4px 0;}
.links a::after{
  content:""; position:absolute; left:0; right:0; bottom:-2px; height:2px;
  background:var(--magenta); transform:scaleX(0); transform-origin:right;
  transition:transform .3s ease;
}
.links a:hover::after{transform:scaleX(1); transform-origin:left;}

.acciones{display:flex; flex:none; align-items:center; gap:10px; white-space:nowrap;}
.nav-cta{
  display:inline-flex; align-items:center; gap:6px;
  background:var(--navy-deep); color:#fff; font-size:14px; font-weight:700;
  padding:11px 20px; border-radius:100px;
  transition:background .25s ease, transform .25s ease;
}
.nav-cta:hover{background:var(--magenta-deep); transform:translateY(-1px);}
.nav-cta .corto{display:none;}

/* Botón hamburguesa: solo en celular y tablet */
.burger{
  display:none; position:relative; width:44px; height:44px; border:none; border-radius:50%;
  background:transparent; cursor:pointer;
}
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
  position:absolute; top:100%; left:0; right:0; z-index:2;
  background:var(--paper); border-bottom:1px solid var(--line);
  padding:6px clamp(20px, 4vw, 64px) 22px;
  max-height:calc(100vh - 76px); max-height:calc(100dvh - 76px); overflow:auto;
  box-shadow:0 24px 40px -20px rgba(18,29,69,.35);
}
.menu-movil ul{list-style:none;}
.menu-movil li + li{border-top:1px solid var(--line);}
.menu-movil li a{display:block; padding:16px 0; font-size:18px; font-weight:700; color:var(--navy-deep);}
.menu-cta{display:flex; justify-content:center; width:100%; margin-top:14px;}
.velo{display:none; position:absolute; inset:100% 0 auto; height:calc(100vh - 76px); height:calc(100dvh - 76px); z-index:1; background:rgba(18,29,69,.45);}

@media (width <= 1050px){
  .links{display:none;}
  .burger,.menu-movil.abierto,.velo{display:block;}
}
@media (max-width:560px){
  .nav-cta{padding:10px 16px;}
  .nav-cta .largo{display:none;}
  .nav-cta .corto{display:inline;}
}
/* En pantallas muy angostas el botón vive dentro del menú, así el logo respira */
@media (max-width:420px){
  .nav-cta{display:none;}
}
@media (prefers-reduced-motion: reduce){
  .burger span{transition:none;}
}
</style>
