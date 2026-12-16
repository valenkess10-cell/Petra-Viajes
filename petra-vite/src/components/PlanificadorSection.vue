<script setup>
// "Armá tu viaje": el cliente filtra por tipo de viaje y región, suma destinos a "Mi viaje"
// y la consulta sale armada por WhatsApp o mail. El catálogo se edita en src/data/destinos.js.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { destinos, tipos, regiones } from '../data/destinos.js'
import { contacto, whatsappUrl } from '../data/contacto.js'
import DestinoArt from './DestinoArt.vue'

const tonoPorRegion = { larioja: 'magenta', argentina: 'navy', sudamerica: 'azul', caribe: 'magenta', europa: 'azul' }

// ---------- Filtros ----------
const tipoActivo = ref('todos')
const regionActiva = ref('todas')

const coincideTipo = (d, t) => t === 'todos' || d.tipos.includes(t)
const coincideRegion = (d, r) => r === 'todas' || d.region === r

const filtrados = computed(() =>
  destinos.filter((d) => coincideTipo(d, tipoActivo.value) && coincideRegion(d, regionActiva.value)),
)
// Cuántos destinos tendría cada opción, respetando el otro filtro
const cantidadTipo = (id) => destinos.filter((d) => coincideTipo(d, id) && coincideRegion(d, regionActiva.value)).length
const cantidadRegion = (id) => destinos.filter((d) => coincideRegion(d, id) && coincideTipo(d, tipoActivo.value)).length

const hayFiltros = computed(() => tipoActivo.value !== 'todos' || regionActiva.value !== 'todas')
function limpiarFiltros() {
  tipoActivo.value = 'todos'
  regionActiva.value = 'todas'
}
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`
const moneda = (n) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)
const precioDesde = (d) => Math.min(...d.salida.precios.map((p) => p.monto))
const nombreTipo = (id) => tipos.find((t) => t.id === id)?.nombre ?? id

// ---------- Mi viaje ----------
const elegidos = ref([])
const estaElegido = (id) => elegidos.value.includes(id)
function alternar(id) {
  elegidos.value = estaElegido(id) ? elegidos.value.filter((x) => x !== id) : [...elegidos.value, id]
}
const elegidosData = computed(() => elegidos.value.map((id) => destinos.find((d) => d.id === id)).filter(Boolean))

const adultos = ref(2)
const menores = ref(0)
const cuando = ref('')
const otroDestino = ref('')
const comentarios = ref('')

const opcionesCuando = ['Todavía no lo sé', 'En los próximos 3 meses', 'Entre 3 y 6 meses', 'Más adelante']

const puedeEnviar = computed(() => elegidos.value.length > 0 || otroDestino.value.trim().length > 0)

function armarMensaje() {
  const l = ['Hola Petra! Quiero armar un viaje.']
  if (elegidosData.value.length) {
    l.push('', 'Destinos que me interesan:')
    elegidosData.value.forEach((d) =>
      l.push(d.salida ? `- ${d.nombre}, salida del ${d.salida.fecha} (${d.salida.duracion})` : `- ${d.nombre} (${d.lugar})`),
    )
  }
  if (otroDestino.value.trim()) l.push('', `Otro destino: ${otroDestino.value.trim()}`)
  let viajan = plural(adultos.value, 'adulto', 'adultos')
  if (menores.value > 0) viajan += ` y ${plural(menores.value, 'menor', 'menores')}`
  l.push('', `Viajamos: ${viajan}`)
  if (cuando.value) l.push(`Cuándo: ${cuando.value}`)
  if (comentarios.value.trim()) l.push('', `Comentarios: ${comentarios.value.trim()}`)
  return l.join('\n')
}

// Enlaces reales (no window.open) para que el navegador no los bloquee como ventana emergente
const hrefWhatsApp = computed(() => (puedeEnviar.value ? whatsappUrl(armarMensaje()) : undefined))
const hrefMail = computed(() =>
  puedeEnviar.value
    ? `mailto:${contacto.email}?subject=${encodeURIComponent('Consulta de viaje')}&body=${encodeURIComponent(armarMensaje())}`
    : undefined,
)

// ---------- Barra flotante (celular): se oculta cuando "Mi viaje" ya está en pantalla ----------
const panel = ref(null)
const panelVisible = ref(false)
let observador
onMounted(() => {
  if (!('IntersectionObserver' in window) || !panel.value) return
  observador = new IntersectionObserver(([e]) => (panelVisible.value = e.isIntersecting), { threshold: 0.15 })
  observador.observe(panel.value)
})
onBeforeUnmount(() => observador?.disconnect())
</script>

<template>
  <section id="armar" class="armar">
    <div class="wrap">
      <div class="section-head">
        <h2>Armá tu viaje a tu manera</h2>
        <p>Elegí qué tipo de viaje buscás y dónde, sumá los destinos que te gusten y nos mandás la consulta ya armada.</p>
      </div>

      <!-- Filtros -->
      <div class="filtros">
        <div class="grupo" role="group" aria-labelledby="f-tipo">
          <span id="f-tipo" class="grupo-titulo">¿Qué tipo de viaje buscás?</span>
          <div class="chips">
            <button type="button" class="chip" :aria-pressed="tipoActivo === 'todos'" @click="tipoActivo = 'todos'">
              Todos
            </button>
            <button
              v-for="t in tipos" :key="t.id" type="button" class="chip"
              :aria-pressed="tipoActivo === t.id"
              :disabled="cantidadTipo(t.id) === 0 && tipoActivo !== t.id"
              @click="tipoActivo = t.id"
            >
              {{ t.nombre }} <span class="n">{{ cantidadTipo(t.id) }}</span>
            </button>
          </div>
        </div>

        <div class="grupo" role="group" aria-labelledby="f-region">
          <span id="f-region" class="grupo-titulo">¿Dónde?</span>
          <div class="chips">
            <button type="button" class="chip" :aria-pressed="regionActiva === 'todas'" @click="regionActiva = 'todas'">
              Todas
            </button>
            <button
              v-for="r in regiones" :key="r.id" type="button" class="chip"
              :aria-pressed="regionActiva === r.id"
              :disabled="cantidadRegion(r.id) === 0 && regionActiva !== r.id"
              @click="regionActiva = r.id"
            >
              {{ r.nombre }} <span class="n">{{ cantidadRegion(r.id) }}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="planner">
        <!-- Resultados -->
        <div>
          <div class="resumen">
            <p aria-live="polite"><strong>{{ plural(filtrados.length, 'destino', 'destinos') }}</strong> para elegir</p>
            <button v-if="hayFiltros" type="button" class="link" @click="limpiarFiltros">Limpiar filtros</button>
          </div>

          <ul v-if="filtrados.length" class="grid">
            <li v-for="d in filtrados" :key="d.id">
              <article class="card" :class="{ on: estaElegido(d.id) }">
                <div class="art">
                  <img v-if="d.imagen" :src="d.imagen" :alt="d.imagenAlt || d.nombre" width="1080" height="340" loading="lazy" />
                  <DestinoArt v-else :tipo="d.tipos[0]" :tono="tonoPorRegion[d.region]" />
                  <span v-if="d.salida" class="badge">Salida {{ d.salida.fechaCorta }}</span>
                </div>
                <div class="body">
                  <span class="lugar">{{ d.lugar }}</span>
                  <h3>{{ d.nombre }}</h3>
                  <p class="desc">{{ d.descripcion }}</p>
                  <template v-if="d.salida">
                    <p class="precio">Desde <strong>{{ moneda(precioDesde(d)) }}</strong> por persona</p>
                    <details class="detalle">
                      <summary>Ver qué incluye</summary>
                      <dl>
                        <dt>Salida</dt>
                        <dd>{{ d.salida.fecha }} · {{ d.salida.duracion }}</dd>
                        <dt>Sale desde</dt>
                        <dd>{{ d.salida.sale }}. Ascenso en {{ d.salida.ascenso.join(', ') }}.</dd>
                        <dt>Precios por persona</dt>
                        <dd>
                          <ul>
                            <li v-for="p in d.salida.precios" :key="p.nombre">{{ p.nombre }}: <strong>{{ moneda(p.monto) }}</strong></li>
                          </ul>
                          <small>{{ d.salida.notaPrecios }}</small>
                        </dd>
                        <dt>Incluye</dt>
                        <dd>
                          <ul><li v-for="i in d.salida.incluye" :key="i">{{ i }}</li></ul>
                        </dd>
                        <dt>Hotel</dt>
                        <dd><a :href="d.salida.hotel.url" target="_blank" rel="noopener">{{ d.salida.hotel.nombre }} (ver ubicación)</a></dd>
                      </dl>
                    </details>
                  </template>
                  <div class="tags">
                    <span v-for="t in d.tipos" :key="t" class="tag">{{ nombreTipo(t) }}</span>
                  </div>
                  <button
                    type="button" class="add" :aria-pressed="estaElegido(d.id)"
                    :aria-label="(estaElegido(d.id) ? 'Quitar ' : 'Sumar ') + d.nombre + (estaElegido(d.id) ? ' de mi viaje' : ' a mi viaje')"
                    @click="alternar(d.id)"
                  >
                    {{ estaElegido(d.id) ? '✓ En mi viaje' : '+ Sumar a mi viaje' }}
                  </button>
                </div>
              </article>
            </li>
          </ul>

          <div v-else class="vacio">
            <p>No encontramos destinos con esa combinación.</p>
            <button type="button" class="btn btn-primary" @click="limpiarFiltros">Ver todos los destinos</button>
            <p class="vacio-sub">¿Tenés otro lugar en mente? Anotalo en “Mi viaje” y lo cotizamos igual.</p>
          </div>
        </div>

        <!-- Panel Mi viaje -->
        <aside id="mi-viaje" ref="panel" class="panel" aria-labelledby="mv-titulo">
          <h3 id="mv-titulo">Mi viaje</h3>

          <ul v-if="elegidosData.length" class="elegidos">
            <li v-for="d in elegidosData" :key="d.id">
              <span><strong>{{ d.nombre }}</strong><small>{{ d.salida ? 'Salida ' + d.salida.fechaCorta + ' · ' + d.salida.duracion : d.lugar }}</small></span>
              <button type="button" class="quitar" :aria-label="'Quitar ' + d.nombre" @click="alternar(d.id)">×</button>
            </li>
          </ul>
          <p v-else class="panel-vacio">Todavía no sumaste destinos. Tocá “Sumar a mi viaje” en los que te gusten.</p>

          <div class="campo">
            <label for="mv-otro">¿Otro destino en mente? <span class="opc">(opcional)</span></label>
            <input id="mv-otro" v-model="otroDestino" type="text" placeholder="Ej: Japón, Mendoza en vendimia…" maxlength="120" />
          </div>

          <div class="fila">
            <div class="campo">
              <span class="etq" id="mv-ad">Adultos</span>
              <div class="stepper" role="group" aria-labelledby="mv-ad">
                <button type="button" aria-label="Menos adultos" :disabled="adultos <= 1" @click="adultos--">−</button>
                <output>{{ adultos }}</output>
                <button type="button" aria-label="Más adultos" :disabled="adultos >= 12" @click="adultos++">+</button>
              </div>
            </div>
            <div class="campo">
              <span class="etq" id="mv-me">Menores</span>
              <div class="stepper" role="group" aria-labelledby="mv-me">
                <button type="button" aria-label="Menos menores" :disabled="menores <= 0" @click="menores--">−</button>
                <output>{{ menores }}</output>
                <button type="button" aria-label="Más menores" :disabled="menores >= 10" @click="menores++">+</button>
              </div>
            </div>
          </div>

          <div class="campo">
            <label for="mv-cuando">¿Cuándo pensás viajar?</label>
            <select id="mv-cuando" v-model="cuando">
              <option value="">Elegí una opción</option>
              <option v-for="o in opcionesCuando" :key="o" :value="o">{{ o }}</option>
            </select>
          </div>

          <div class="campo">
            <label for="mv-com">Algo más que quieras contarnos <span class="opc">(opcional)</span></label>
            <textarea id="mv-com" v-model="comentarios" rows="3" maxlength="400" placeholder="Presupuesto, fechas exactas, si es luna de miel…"></textarea>
          </div>

          <a class="btn btn-primary cta" :href="hrefWhatsApp" :aria-disabled="!puedeEnviar" :class="{ off: !puedeEnviar }"
             target="_blank" rel="noopener" @click="!puedeEnviar && $event.preventDefault()">
            Armar mi viaje por WhatsApp →
          </a>
          <a class="mail" :href="hrefMail" :aria-disabled="!puedeEnviar" :class="{ off: !puedeEnviar }"
             @click="!puedeEnviar && $event.preventDefault()">
            O enviar la consulta por mail
          </a>
          <p v-if="!puedeEnviar" class="ayuda">Sumá al menos un destino para poder enviar tu consulta.</p>
          <p v-else class="ayuda">Se abre WhatsApp con tu consulta escrita. Un asesor de Petra te responde con una propuesta.</p>
        </aside>
      </div>
    </div>

    <!-- Barra flotante en celular -->
    <a v-if="elegidos.length && !panelVisible" href="#mi-viaje" class="flotante">
      <span>Mi viaje · {{ plural(elegidos.length, 'destino', 'destinos') }}</span>
      <strong>Ver y armar →</strong>
    </a>
  </section>
</template>

<style scoped>
.armar{background:var(--paper-2); scroll-margin-top:76px;}

/* ---------- Filtros ---------- */
.filtros{display:grid; gap:22px; margin-bottom:40px;}
.grupo-titulo{display:block; font-weight:700; font-size:15px; color:var(--navy-deep); margin-bottom:10px;}
.chips{display:flex; flex-wrap:wrap; gap:8px;}
.chip{
  font:600 14px var(--font-body); color:var(--ink); background:#fff;
  border:1.5px solid var(--line); border-radius:100px; padding:8px 16px; cursor:pointer;
  transition:background .2s ease, color .2s ease, border-color .2s ease;
}
.chip:hover:not(:disabled){border-color:var(--navy-deep);}
.chip[aria-pressed="true"]{background:var(--navy-deep); border-color:var(--navy-deep); color:#fff;}
.chip:disabled{opacity:.4; cursor:not-allowed;}
.chip .n{font-weight:500; opacity:.65; margin-left:4px; font-size:12.5px;}

/* ---------- Layout ---------- */
.planner{display:grid; grid-template-columns:minmax(0,1fr) 380px; gap:32px; align-items:start;}
.resumen{display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:18px; color:var(--ink-soft); font-size:15px;}
.resumen strong{color:var(--navy-deep);}
.link{background:none; border:none; font:700 14px var(--font-body); color:var(--magenta-deep); cursor:pointer; text-decoration:underline; text-underline-offset:3px;}

.grid{list-style:none; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px;}
/* Si una tarjeta despliega su detalle, no estira a la de al lado */
.grid li:has(details[open]){align-self:start;}

/* ---------- Tarjetas ---------- */
.card{
  height:100%; background:#fff; border:1.5px solid var(--line); border-radius:16px; overflow:hidden;
  display:flex; flex-direction:column;
  transition:border-color .2s ease, box-shadow .2s ease;
}
.card.on{border-color:var(--magenta); box-shadow:0 0 0 3px rgba(217,36,133,.14);}
.art{height:124px; position:relative;}
.art :deep(svg), .art img{width:100%; height:100%; display:block;}
.art img{object-fit:cover; object-position:center 30%;}
.badge{position:absolute; top:12px; left:12px; background:var(--magenta); color:#fff; font-size:12.5px; font-weight:700; padding:5px 12px; border-radius:100px; box-shadow:0 6px 16px -6px rgba(0,0,0,.4);}
.body{padding:16px 18px 18px; display:flex; flex-direction:column; flex:1;}
.lugar{font-size:12.5px; font-weight:600; color:var(--ink-soft);}
.body h3{font-size:18px; color:var(--navy-deep); margin-top:4px;}
.desc{font-size:14px; color:var(--ink-soft); margin-top:8px;}
.precio{margin-top:10px; font-size:14.5px; color:var(--ink);}
.precio strong{color:var(--magenta-deep); font-size:16px;}
.detalle{margin-top:10px; font-size:13.5px; color:var(--ink);}
.detalle summary{cursor:pointer; font-weight:700; color:var(--navy); list-style:none; display:inline-flex; align-items:center; gap:6px;}
.detalle summary::-webkit-details-marker{display:none;}
.detalle summary::after{content:'▾'; transition:transform .2s ease;}
.detalle[open] summary::after{transform:rotate(180deg);}
.detalle dl{margin-top:10px; display:grid; gap:2px; background:var(--paper); border-radius:12px; padding:12px 14px;}
.detalle dt{font-weight:700; color:var(--navy-deep); margin-top:8px;}
.detalle dt:first-child{margin-top:0;}
.detalle dd{color:var(--ink-soft);}
.detalle ul{margin:2px 0 0 18px;}
.detalle small{display:block; margin-top:4px;}
.detalle a{color:var(--magenta-deep); font-weight:600; text-decoration:underline; text-underline-offset:3px;}
.tags{display:flex; flex-wrap:wrap; gap:6px; margin-top:auto; padding-top:12px;}
.tag{font-size:12px; font-weight:600; color:var(--navy); background:var(--paper-2); padding:3px 10px; border-radius:100px;}
.add{
  margin-top:14px; width:100%; font:700 14px var(--font-body); cursor:pointer;
  color:var(--navy-deep); background:transparent; border:1.5px solid var(--navy-deep);
  border-radius:100px; padding:10px 16px;
  transition:background .2s ease, color .2s ease, border-color .2s ease;
}
.add:hover{background:var(--navy-deep); color:#fff;}
.card.on .add{background:var(--magenta); border-color:var(--magenta); color:#fff;}

.vacio{background:#fff; border:1.5px dashed var(--line); border-radius:16px; padding:40px 28px; text-align:center; display:grid; gap:16px; justify-items:center;}
.vacio-sub{font-size:14px; color:var(--ink-soft);}

/* ---------- Panel Mi viaje ---------- */
.panel{
  position:sticky; top:96px; max-height:calc(100vh - 116px); overflow:auto;
  background:#fff; border:1.5px solid var(--line); border-radius:20px; padding:24px;
  display:flex; flex-direction:column; gap:18px;
}
.panel h3{font-size:22px; color:var(--navy-deep);}
.elegidos{list-style:none; display:grid; gap:8px;}
.elegidos li{display:flex; justify-content:space-between; align-items:center; gap:12px; background:var(--paper); border-radius:12px; padding:10px 12px 10px 14px; font-size:14px;}
.elegidos small{display:block; color:var(--ink-soft); font-size:12.5px;}
.quitar{flex:none; width:30px; height:30px; border-radius:50%; border:none; background:#fff; color:var(--navy-deep); font-size:20px; line-height:1; cursor:pointer;}
.quitar:hover{background:var(--magenta-tint);}
.panel-vacio{font-size:14px; color:var(--ink-soft); background:var(--paper); border:1.5px dashed var(--line); border-radius:12px; padding:14px;}

.campo{display:grid; gap:6px;}
.campo label, .etq{font-size:14px; font-weight:600; color:var(--ink);}
.opc{font-weight:400; color:var(--ink-soft);}
.campo input, .campo select, .campo textarea{
  width:100%; font:400 15px var(--font-body); color:var(--ink); background:#fff;
  border:1.5px solid var(--line); border-radius:12px; padding:10px 12px;
}
.campo textarea{resize:vertical; min-height:76px;}
.campo input:focus, .campo select:focus, .campo textarea:focus{border-color:var(--navy);}
.fila{display:grid; grid-template-columns:1fr 1fr; gap:14px;}
.stepper{display:flex; align-items:center; justify-content:space-between; border:1.5px solid var(--line); border-radius:12px; padding:4px;}
.stepper button{width:36px; height:36px; border:none; border-radius:9px; background:var(--paper-2); color:var(--navy-deep); font-size:20px; cursor:pointer;}
.stepper button:disabled{opacity:.35; cursor:not-allowed;}
.stepper output{font-weight:700; min-width:28px; text-align:center;}

.cta{justify-content:center; width:100%;}
.cta.off, .mail.off{opacity:.45; cursor:not-allowed; pointer-events:auto;}
.cta.off:hover{transform:none; background:var(--magenta);}
.mail{text-align:center; font-weight:700; font-size:14px; color:var(--navy-deep); text-decoration:underline; text-underline-offset:3px;}
.ayuda{font-size:13px; color:var(--ink-soft); text-align:center;}

/* ---------- Barra flotante (solo celular / tablet) ---------- */
.flotante{
  position:fixed; z-index:40; left:16px; right:16px; bottom:calc(16px + env(safe-area-inset-bottom, 0px));
  display:flex; justify-content:space-between; align-items:center; gap:12px;
  background:var(--navy-deep); color:#fff; border-radius:100px; padding:14px 22px;
  font-size:14.5px; box-shadow:0 14px 34px -10px rgba(18,29,69,.6);
}
.flotante strong{color:#f2a9c9;}

@media (max-width:1100px){
  .planner{grid-template-columns:1fr;}
  .panel{position:static; max-height:none; overflow:visible;}
}
@media (min-width:1101px){
  .flotante{display:none;}
}
@media (max-width:640px){
  .grid{grid-template-columns:1fr;}
  .panel{padding:20px;}
}
</style>
