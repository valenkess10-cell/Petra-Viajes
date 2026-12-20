<script setup>
// "Armá tu viaje": el cliente filtra por tipo de viaje y región, suma destinos a "Mi viaje"
// y la consulta sale armada por WhatsApp o mail. El catálogo se edita en src/data/destinos.js.
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { destinos, moneda, precioDesde, tipos, regiones } from '../data/destinos.js'
import { contacto, whatsappUrl } from '../data/contacto.js'

// ---------- Filtros ----------
const tipoActivo = ref('todos')
const regionActiva = ref('todas')
const busqueda = ref('')
const normalizar = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const coincideBusqueda = (d) => normalizar(`${d.nombre} ${d.lugar} ${d.salida.fecha}`).includes(normalizar(busqueda.value))

const coincideTipo = (d, t) => t === 'todos' || d.tipos.includes(t)
const coincideRegion = (d, r) => r === 'todas' || d.region === r

const filtrados = computed(() =>
  destinos.filter((d) => coincideTipo(d, tipoActivo.value) && coincideRegion(d, regionActiva.value) && coincideBusqueda(d)),
)
const cantidadTipo = (id) => destinos.filter((d) => coincideTipo(d, id)).length
const cantidadRegion = (id) => destinos.filter((d) => coincideRegion(d, id)).length

function elegirTipo(id) {
  tipoActivo.value = id
  if (id !== 'todos' && !destinos.some((d) => coincideTipo(d, id) && coincideRegion(d, regionActiva.value)) && cantidadTipo(id)) {
    regionActiva.value = 'todas'
  }
}

function elegirRegion(id) {
  regionActiva.value = id
  if (id !== 'todas' && !destinos.some((d) => coincideTipo(d, tipoActivo.value) && coincideRegion(d, id))) {
    tipoActivo.value = 'todos'
  }
}

const hayFiltros = computed(() => tipoActivo.value !== 'todos' || regionActiva.value !== 'todas' || busqueda.value.trim().length > 0)
function limpiarFiltros() {
  busqueda.value = ''
  tipoActivo.value = 'todos'
  regionActiva.value = 'todas'
}
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`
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
      l.push(`- ${d.nombre} (${d.salida.fecha})`),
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

// ---------- "Mi viaje" en celular: una hoja que sube desde abajo ----------
const seccion = ref(null)
const panel = ref(null)
const refOtro = ref(null)
const sheet = ref(false)       // hoja abierta
const esMovil = ref(false)     // pantalla de celular o tablet (<= 1100 px)
const enSeccion = ref(false)   // la sección está en pantalla: solo entonces se muestra la barra flotante
let ultimoFoco = null
let mq
let observador
let overflowAnterior = null
let fondoInerte = []

function abrirSheet() {
  ultimoFoco = document.activeElement
  sheet.value = true
  nextTick(() => panel.value?.querySelector('.cerrar')?.focus())
}
function cerrarSheet() {
  sheet.value = false
}
// "¿No encontrás tu destino?": lleva al campo de otro destino
function irAOtroDestino() {
  if (esMovil.value) abrirSheet()
  nextTick(() => {
    refOtro.value?.focus()
    if (!esMovil.value) refOtro.value?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  })
}

const alCambiarPantalla = (e) => {
  esMovil.value = e.matches
  if (!e.matches) sheet.value = false
}
const alTeclear = (e) => {
  if (!sheet.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    cerrarSheet()
  }
  if (e.key !== 'Tab') return
  const controles = [...panel.value.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex="0"]')]
    .filter((el) => el.getClientRects().length > 0)
  const primero = controles[0]
  const ultimo = controles.at(-1)
  if (e.shiftKey && (document.activeElement === primero || !panel.value.contains(document.activeElement))) {
    e.preventDefault()
    ultimo?.focus()
  } else if (!e.shiftKey && (document.activeElement === ultimo || !panel.value.contains(document.activeElement))) {
    e.preventDefault()
    primero?.focus()
  }
}

// Con la hoja abierta, la página de atrás no se desplaza
function liberarFondo() {
  fondoInerte.forEach(([elemento, anterior]) => { elemento.inert = anterior })
  fondoInerte = []
  if (overflowAnterior !== null) document.body.style.overflow = overflowAnterior
  overflowAnterior = null
}
watch(sheet, (abierta) => {
  if (abierta) {
    overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Aísla el diálogo para teclado y lectores de pantalla, manteniendo activo el fondo que lo cierra.
    let actual = panel.value
    while (actual && actual !== document.body) {
      for (const hermano of actual.parentElement.children) {
        if (hermano !== actual && !hermano.classList.contains('fondo')) {
          fondoInerte.push([hermano, hermano.inert])
          hermano.inert = true
        }
      }
      actual = actual.parentElement
    }
  } else {
    liberarFondo()
    const volverA = ultimoFoco?.isConnected ? ultimoFoco : seccion.value?.querySelector('.flotante')
    nextTick(() => {
      if (volverA?.getClientRects().length) volverA.focus()
    })
    ultimoFoco = null
  }
}, { flush: 'post' })

onMounted(() => {
  mq = window.matchMedia('(max-width: 1100px)')
  esMovil.value = mq.matches
  mq.addEventListener('change', alCambiarPantalla)
  window.addEventListener('keydown', alTeclear)
  if ('IntersectionObserver' in window && seccion.value) {
    observador = new IntersectionObserver(([e]) => (enSeccion.value = e.isIntersecting))
    observador.observe(seccion.value)
  }
})
onBeforeUnmount(() => {
  mq?.removeEventListener('change', alCambiarPantalla)
  window.removeEventListener('keydown', alTeclear)
  observador?.disconnect()
  liberarFondo()
})
</script>

<template>
  <section id="armar" ref="seccion" class="armar">
    <div class="wrap">
      <div class="section-head">
        <h2>Armá tu viaje a tu manera</h2>
        <p>Elegí qué tipo de viaje buscás y dónde, sumá los destinos que te gusten y nos mandás la consulta ya armada.</p>
      </div>

      <!-- Filtros -->
      <div class="filtros">
        <div class="busqueda">
          <label for="buscar-salida" class="grupo-titulo">Buscá una salida</label>
          <input id="buscar-salida" v-model="busqueda" type="search" placeholder="Ej: Termas, Córdoba o febrero" aria-controls="resultados-salidas" />
        </div>
        <div class="grupo" role="group" aria-labelledby="f-tipo">
          <span id="f-tipo" class="grupo-titulo">¿Qué tipo de viaje buscás?</span>
          <div class="chips">
            <button type="button" class="chip chip-general" :aria-pressed="tipoActivo === 'todos'" @click="tipoActivo = 'todos'">
              Todos
            </button>
            <button
              v-for="t in tipos" :key="t.id" type="button" class="chip"
              :aria-pressed="tipoActivo === t.id"
              :disabled="cantidadTipo(t.id) === 0"
              @click="elegirTipo(t.id)"
            >
              {{ t.nombre }} <span class="n">{{ cantidadTipo(t.id) }}</span>
            </button>
          </div>
        </div>

        <div class="grupo" role="group" aria-labelledby="f-region">
          <span id="f-region" class="grupo-titulo">¿Dónde?</span>
          <div class="chips">
            <button type="button" class="chip chip-general" :aria-pressed="regionActiva === 'todas'" @click="regionActiva = 'todas'">
              Todas
            </button>
            <button
              v-for="r in regiones" :key="r.id" type="button" class="chip"
              :aria-pressed="regionActiva === r.id"
              @click="elegirRegion(r.id)"
            >
              {{ r.nombre }} <span v-if="cantidadRegion(r.id)" class="n">{{ cantidadRegion(r.id) }}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="planner">
        <!-- Resultados -->
        <div id="resultados-salidas">
          <div class="resumen">
            <p aria-live="polite"><strong>{{ plural(filtrados.length, 'salida', 'salidas') }}</strong> para elegir</p>
            <button v-if="hayFiltros" type="button" class="link" @click="limpiarFiltros">Limpiar filtros</button>
          </div>

          <ul v-if="filtrados.length" class="grid">
            <li v-for="d in filtrados" :key="d.id">
              <article class="card" :class="{ on: estaElegido(d.id), destacada: d.salida }">
                <div class="art">
                  <img v-if="d.imagen" :src="d.imagen" :alt="d.imagenAlt || d.nombre" :style="d.imagenPos ? { objectPosition: d.imagenPos } : null" width="1080" height="340" loading="lazy" />
                  <div v-else class="art-vacio" role="img" :aria-label="d.nombre"></div>
                  <span class="badge">{{ d.salida.fecha }}</span>
                </div>
                <div class="body">
                  <span class="lugar">{{ d.lugar }}</span>
                  <h3>{{ d.nombre }}</h3>
                  <p v-if="d.descripcion" class="desc">{{ d.descripcion }}</p>
                  <p class="precio">
                    <span v-if="d.salida.precios.length > 1">Desde </span><strong>{{ moneda(precioDesde(d)) }}</strong>
                    <span v-if="d.salida.notaPrecios"> por persona</span>
                    <del v-if="d.salida.precioAnterior">{{ moneda(d.salida.precioAnterior) }}</del>
                  </p>
                  <template v-if="d.salida.incluye">
                    <details class="detalle">
                      <summary>Ver qué incluye</summary>
                      <dl>
                        <dt>Salida</dt>
                        <dd>{{ d.salida.fecha }}<template v-if="d.salida.duracion"> · {{ d.salida.duracion }}</template></dd>
                        <template v-if="d.salida.sale || d.salida.ascenso">
                          <dt>Sale desde</dt>
                          <dd>{{ [d.salida.sale, d.salida.ascenso && 'Ascenso en ' + d.salida.ascenso.join(', ')].filter(Boolean).join('. ') }}.</dd>
                        </template>
                        <dt>Precios por persona</dt>
                        <dd>
                          <template v-if="d.salida.tarifas">
                            <div v-for="t in d.salida.tarifas" :key="t.hotel" class="sub">
                              <strong>
                                <a v-if="t.url" :href="t.url" target="_blank" rel="noopener">{{ t.hotel }}</a><template v-else>{{ t.hotel }}</template>
                                <template v-if="t.categoria"> · {{ t.categoria }}</template>
                              </strong>
                              <small v-if="t.nota">{{ t.nota }}</small>
                              <ul><li v-for="i in t.items" :key="i.nombre">{{ i.nombre }}: <strong>{{ moneda(i.monto) }}</strong></li></ul>
                            </div>
                          </template>
                          <ul v-else>
                            <li v-for="p in d.salida.precios" :key="p.nombre || p.monto">
                              <template v-if="p.nombre">{{ p.nombre }}: </template><strong>{{ moneda(p.monto) }}</strong>
                            </li>
                          </ul>
                          <small v-if="d.salida.notaPrecios">{{ d.salida.notaPrecios }}</small>
                        </dd>
                        <template v-if="d.salida.contado">
                          <dt>Pago en efectivo</dt>
                          <dd>{{ d.salida.contado }}</dd>
                        </template>
                        <template v-if="d.salida.financiacion">
                          <dt>Con tarjeta</dt>
                          <dd>
                            <div v-for="f in d.salida.financiacion" :key="f.tarjeta" class="sub">
                              <strong>{{ f.tarjeta }}</strong>
                              <ul><li v-for="p in f.planes" :key="p.nombre">{{ p.nombre }} <strong>{{ moneda(p.monto) }}</strong></li></ul>
                            </div>
                          </dd>
                        </template>
                        <template v-if="d.salida.promos">
                          <dt>Promos</dt>
                          <dd><ul><li v-for="p in d.salida.promos" :key="p">{{ p }}</li></ul></dd>
                        </template>
                        <template v-if="d.salida.ninos">
                          <dt>Niños</dt>
                          <dd>
                            <ul>
                              <li v-for="n in d.salida.ninos" :key="n.nombre">
                                {{ n.nombre }}: <strong>{{ moneda(n.monto) }}</strong>
                                <small v-if="n.nota">{{ n.nota }}</small>
                              </li>
                            </ul>
                          </dd>
                        </template>
                        <template v-if="d.salida.adicionales">
                          <dt>Podés adicionar</dt>
                          <dd><ul><li v-for="a in d.salida.adicionales" :key="a.nombre">{{ a.nombre }}: <strong>{{ moneda(a.monto) }}</strong></li></ul></dd>
                        </template>
                        <dt>Incluye</dt>
                        <dd>
                          <ul><li v-for="i in d.salida.incluye" :key="i">{{ i }}</li></ul>
                        </dd>
                        <template v-if="d.salida.visitas">
                          <dt>Visitas incluidas</dt>
                          <dd><ul><li v-for="v in d.salida.visitas" :key="v">{{ v }}</li></ul></dd>
                        </template>
                        <template v-if="d.salida.opcionales">
                          <dt>Opcionales en destino</dt>
                          <dd><ul><li v-for="o in d.salida.opcionales" :key="o">{{ o }}</li></ul></dd>
                        </template>
                        <template v-if="d.salida.hotel">
                          <dt>Hotel</dt>
                          <dd>
                            <a v-if="d.salida.hotel.url" :href="d.salida.hotel.url" target="_blank" rel="noopener">{{ d.salida.hotel.nombre }} ({{ d.salida.hotel.enlace || 'ver ubicación' }})</a>
                            <template v-else>{{ d.salida.hotel.nombre }}</template>
                          </dd>
                        </template>
                        <template v-if="d.salida.condiciones">
                          <dt>Condiciones</dt>
                          <dd><ul><li v-for="c in d.salida.condiciones" :key="c">{{ c }}</li></ul></dd>
                        </template>
                      </dl>
                    </details>
                  </template>
                  <p v-else-if="d.salida.sale" class="desc">Hora de salida: {{ d.salida.sale }}</p>
                  <div class="tags">
                    <span v-for="t in d.tipos" :key="t" class="tag">{{ nombreTipo(t) }}</span>
                  </div>
                  <button
                    type="button" class="add" :aria-pressed="estaElegido(d.id)"
                    :aria-label="(estaElegido(d.id) ? 'Quitar ' : 'Sumar ') + d.nombre + ', ' + d.salida.fecha + (estaElegido(d.id) ? ' de mi viaje' : ' a mi viaje')"
                    @click="alternar(d.id)"
                  >
                    {{ estaElegido(d.id) ? '✓ En mi viaje' : '+ Sumar a mi viaje' }}
                  </button>
                </div>
              </article>
            </li>
            <li class="otro">
              <div class="otro-card">
                <div>
                  <strong>¿No encontrás tu destino?</strong>
                  <span>Contanos cuál tenés en mente y lo cotizamos igual.</span>
                </div>
                <button type="button" class="btn-sec" @click="irAOtroDestino">Anotar otro destino</button>
              </div>
            </li>
          </ul>

          <div v-else class="vacio">
            <p>No encontramos salidas con esa búsqueda o combinación de filtros.</p>
            <button v-if="hayFiltros" type="button" class="btn btn-primary" @click="limpiarFiltros">Ver todas las salidas</button>
            <button v-else type="button" class="btn btn-primary" @click="irAOtroDestino">Anotar otro destino</button>
            <p class="vacio-sub">¿Tenés otro lugar en mente? Anotalo en “Mi viaje” y lo cotizamos igual.</p>
          </div>
        </div>

        <!-- Panel Mi viaje -->
        <div v-if="esMovil && sheet" class="fondo" @click="cerrarSheet"></div>
        <aside
          id="mi-viaje" ref="panel" class="panel" :class="{ abierto: sheet }"
          :inert="esMovil && !sheet"
          :role="esMovil ? 'dialog' : undefined" :aria-modal="esMovil && sheet ? 'true' : undefined"
          aria-labelledby="mv-titulo"
        >
          <div class="panel-cab">
            <h3 id="mv-titulo">Mi viaje</h3>
            <button type="button" class="cerrar" aria-label="Cerrar Mi viaje" @click="cerrarSheet">×</button>
          </div>

          <div class="panel-cuerpo">
          <ul v-if="elegidosData.length" class="elegidos">
            <li v-for="d in elegidosData" :key="d.id">
              <span><strong>{{ d.nombre }}</strong><small>{{ d.salida.fecha }}</small></span>
              <button type="button" class="quitar" :aria-label="'Quitar ' + d.nombre" @click="alternar(d.id)">×</button>
            </li>
          </ul>
          <p v-else class="panel-vacio">Todavía no sumaste destinos. Tocá “Sumar a mi viaje” en los que te gusten.</p>

          <div class="campo">
            <label for="mv-otro">¿Otro destino en mente? <span class="opc">(opcional)</span></label>
            <input id="mv-otro" ref="refOtro" v-model="otroDestino" type="text" placeholder="Ej: Japón, Mendoza en vendimia…" maxlength="120" />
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

          </div>

          <div class="panel-pie">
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
          </div>
        </aside>
      </div>
    </div>

    <!-- Barra flotante en celular: abre "Mi viaje" -->
    <button v-if="esMovil && puedeEnviar" v-show="enSeccion && !sheet" type="button" class="flotante" @click="abrirSheet">
      <span>{{ elegidos.length ? 'Mi viaje · ' + plural(elegidos.length, 'destino', 'destinos') : 'Mi viaje · a medida' }}</span>
      <strong>Ver y armar →</strong>
    </button>
  </section>
</template>

<style scoped>
.precio del{margin-left:8px;font-size:.875em;}
.armar{background:var(--paper-2); scroll-margin-top:76px;}

/* ---------- Filtros ---------- */
.filtros{display:grid; grid-template-columns:minmax(0,1fr); gap:22px; margin-bottom:40px;}
.busqueda{width:100%;max-width:720px;}
.busqueda input{
  display:block;width:100%;min-height:56px;padding:15px 18px;
  border:1.5px solid var(--line);border-radius:12px;background:#fff;
  font:inherit;font-size:16px;line-height:1.5;color:var(--ink);
  transition:border-color .2s ease,box-shadow .2s ease;
}
.busqueda input::placeholder{color:var(--ink-soft);opacity:1;}
.busqueda input:hover{border-color:var(--navy-soft);}
.busqueda input:focus{border-color:var(--magenta);box-shadow:0 0 0 3px rgba(217,36,133,.12);}
.grupo{min-width:0;}
.grupo-titulo{display:block; font-weight:700; font-size:15px; color:var(--navy-deep); margin-bottom:10px;}
.chips{display:flex; flex-wrap:wrap; gap:8px;}
.chip{
  font:600 14px var(--font-body); color:var(--ink); background:#fff;
  border:1.5px solid var(--line); border-radius:100px; padding:8px 16px; cursor:pointer;
  transition:background .2s ease, color .2s ease, border-color .2s ease;
}
.chip:hover:not(:disabled){border-color:var(--navy-deep);}
.chip[aria-pressed="true"]{background:var(--navy-deep); border-color:var(--navy-deep); color:#fff;}
.chip.chip-general{background:var(--magenta-tint);border-color:var(--magenta);color:var(--magenta-deep);}
.chip.chip-general[aria-pressed="true"]{background:var(--magenta);color:#fff;}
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
.art-vacio{width:100%; height:100%; background:linear-gradient(135deg,var(--navy-deep),var(--magenta));}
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
.detalle .sub{margin-top:6px;}
.detalle .sub:first-child{margin-top:0;}
.detalle .sub > strong{color:var(--navy-deep);}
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
  position:sticky; top:96px; max-height:calc(100vh - 116px); overflow:hidden;
  background:#fff; border:1.5px solid var(--line); border-radius:20px;
  display:flex; flex-direction:column;
}
.panel-cab{padding:22px 24px 12px;}
.panel-cuerpo{flex:1; min-height:0; overflow:auto; overscroll-behavior:contain; padding:4px 24px 18px; display:flex; flex-direction:column; gap:18px;}
/* El botón de enviar siempre queda a la vista, aunque la lista de destinos sea larga */
.panel-pie{flex:none; padding:14px 24px 20px; border-top:1px solid var(--line); background:#fff; display:flex; flex-direction:column; gap:10px;}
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
  width:100%; font:400 16px var(--font-body); color:var(--ink); background:#fff;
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

/* ---------- Otro destino ---------- */
.otro{grid-column:1 / -1;}
.otro-card{
  display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;
  border:1.5px dashed #c9c4b3; border-radius:16px; padding:18px 20px;
}
.otro-card strong{display:block; color:var(--navy-deep);}
.otro-card span{font-size:14px; color:var(--ink-soft);}
.btn-sec{
  font:700 14px var(--font-body); color:var(--navy-deep); background:#fff; cursor:pointer;
  border:1.5px solid var(--navy-deep); border-radius:100px; padding:0 18px; min-height:44px;
  transition:background .2s ease, color .2s ease;
}
.btn-sec:hover{background:var(--navy-deep); color:#fff;}

/* ---------- Cabecera del panel ---------- */
.panel-cab{display:flex; justify-content:space-between; align-items:center; gap:12px;}
.cerrar{
  flex:none; width:44px; height:44px; border:none; border-radius:50%; cursor:pointer;
  background:var(--paper-2); color:var(--navy-deep); font-size:26px; line-height:1;
}

/* ---------- Barra flotante (solo celular / tablet) ---------- */
.flotante{
  position:fixed; z-index:40; left:16px; right:16px; bottom:calc(16px + env(safe-area-inset-bottom, 0px));
  display:flex; justify-content:space-between; align-items:center; gap:12px;
  background:var(--navy-deep); color:#fff; border:none; border-radius:100px; padding:0 22px; min-height:56px;
  font:600 14.5px var(--font-body); cursor:pointer; text-align:left;
  box-shadow:0 14px 34px -10px rgba(18,29,69,.6);
}
.flotante strong{color:#f2a9c9;}

/* ---------- Tablet y celular: "Mi viaje" es una hoja que sube desde abajo ---------- */
@media (max-width:1100px){
  .planner{grid-template-columns:minmax(0,1fr);}
  .panel{
    position:fixed; left:0; right:0; bottom:0; top:auto; z-index:60;
    max-height:88vh; max-height:88dvh; overflow:hidden;
    border-radius:22px 22px 0 0; border-width:1.5px 0 0;
    transform:translateY(105%); visibility:hidden;
    transition:transform .3s ease, visibility 0s linear .3s;
  }
  .panel.abierto{transform:none; visibility:visible; transition:transform .3s ease, visibility 0s;}
  .fondo{position:fixed; inset:0; z-index:55; background:rgba(18,29,69,.55);}
}
@media (min-width:1101px){
  .flotante, .fondo, .cerrar{display:none;}
}
@media (prefers-reduced-motion: reduce){
  .panel, .panel.abierto{transition:none;}
}

/* ---------- Celular ---------- */
@media (max-width:640px){
  /* Filtros en una sola fila que se desliza con el dedo */
  .filtros{gap:14px; margin-bottom:22px;}
  .grupo-titulo{margin-bottom:8px;}
  .chips{
    flex-wrap:nowrap; overflow-x:auto; margin:0 -20px; padding:2px 20px 8px;
    scroll-snap-type:x proximity; scrollbar-width:none;
  }
  .chips::-webkit-scrollbar{display:none;}
  .chip{flex:none; min-height:44px; scroll-snap-align:start;}

  /* Tarjetas compactas: dibujo a la izquierda, texto a la derecha */
  .grid{grid-template-columns:1fr; gap:12px;}
  .card:not(.destacada){display:grid; grid-template-columns:104px minmax(0,1fr);}
  .card:not(.destacada) .art{height:auto; min-height:100%;}
  .card:not(.destacada) .art :deep(svg), .card:not(.destacada) .art img{position:absolute; inset:0;}
  .card:not(.destacada) .body{padding:12px 14px 14px;}
  .card:not(.destacada) .body h3{font-size:16px; margin-top:2px;}
  .card:not(.destacada) .desc{
    font-size:13.5px; margin-top:4px;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;
  }
  .card:not(.destacada) .tags{display:none;}
  .card:not(.destacada) .add{margin-top:10px; width:auto; align-self:flex-start; min-height:44px; padding:0 18px;}
  /* La salida con fecha (con foto y detalle) mantiene el formato grande */
  .destacada .art{height:150px;}
  /* Letra y zonas táctiles cómodas en el celular */
  .lugar, .tag, .badge, .detalle small{font-size:13px;}
  .detalle{font-size:14.5px;}
  .detalle summary{min-height:44px;}
  .detalle dl{padding:12px 14px 14px;}
  .detalle a{display:inline-block; padding:2px 0;}
  .tag{padding:4px 11px;}
  .destacada .add{min-height:44px;}

  .panel-cab{padding:18px 18px 8px;}
  .panel-cuerpo{padding:4px 18px 16px;}
  .panel-pie{padding:12px 18px calc(16px + env(safe-area-inset-bottom, 0px));}
  .stepper button{width:44px; height:44px;}
  .quitar{width:40px; height:40px;}
  .otro-card{padding:16px;}
  .otro-card .btn-sec{width:100%;}
}
</style>
