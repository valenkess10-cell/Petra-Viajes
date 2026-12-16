<script setup>
import HeroShader from './HeroShader.vue'
import { destinos } from '../data/destinos.js'

const ciudades = [...new Set(destinos.map((d) => d.nombre.toLocaleUpperCase('es-AR')))]
const tira = [...ciudades, ...ciudades]
</script>

<template>
  <section class="hero">
    <HeroShader />
    <div class="wrap hero-content">
      <div>
        <div class="hero-kicker"><span class="dot"></span> Agencia de viajes · La Rioja, Argentina</div>
        <h1>Cada viaje empieza con una <em>buena</em> ruta.</h1>
        <p class="lead">Diseñamos itinerarios a medida, con la logística resuelta y alguien real del otro lado del teléfono en cada paso del camino.</p>
        <div class="hero-actions">
          <a href="#armar" class="btn btn-primary">Armar mi viaje →</a>
          <a href="#destinos" class="btn btn-ghost">Ver destinos</a>
        </div>
      </div>
    </div>

    <div v-if="tira.length" class="strip">
      <div class="strip-track">
        <span v-for="(ciudad, i) in tira" :key="i">{{ ciudad }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{
  position:relative;
  background:var(--navy-deep);
  color:#fff;
  overflow:hidden;
  padding:0;
}
.hero::before,.hero::after{
  content:"";position:absolute;inset:0;pointer-events:none;
}
.hero::before{
  background:
    radial-gradient(circle, #a7509a 1px, transparent 1.8px) 0 0 / 8px 8px,
    linear-gradient(135deg,var(--navy),var(--navy-deep) 55%,var(--magenta-deep));
  mask-image:radial-gradient(ellipse at 78% 53%,#000 0%,transparent 70%);
}
.hero::after{
  background:linear-gradient(90deg,var(--navy-deep) 0%,rgba(18,29,69,.88) 28%,rgba(18,29,69,.15) 69%);
}
.hero-content{
  position:relative;z-index:2;display:grid;align-items:center;
  min-height:clamp(440px, 42vw, 590px);
  padding-block:clamp(70px, 8vw, 112px);
}
.hero-kicker{
  font-size:14px; font-weight:600; color:#f0b9d1; letter-spacing:0.02em;
  display:flex; align-items:center; gap:10px; margin-bottom:22px;
}
.hero-kicker .dot{width:6px; height:6px; border-radius:50%; background:var(--magenta);}
.hero h1{
  font-size:clamp(32px, 4.2vw, 50px);
  line-height:1.08;
  max-width:620px;
  color:#fff;
}
.hero h1 em{font-style:normal; color:#f2a9c9;}
.hero p.lead{
  margin-top:24px; max-width:460px;
  font-size:17.5px; color:#c7cbe2;
}
.hero-actions{display:flex; gap:14px; margin-top:36px; flex-wrap:wrap;}

.strip{
  position:relative; z-index:2;
  border-top:1px solid rgba(255,255,255,0.14);
  background:rgba(18,29,69,.68);
  overflow:hidden;
  padding:18px 0;
}
.strip-track{
  display:flex; gap:0; width:max-content;
  animation:scroll-strip 32s linear infinite;
}
.strip-track span{
  font-family:var(--font-display); font-weight:700; font-stretch:125%;
  font-size:13.5px; letter-spacing:0.16em; color:rgba(255,255,255,0.78);
  padding:0 28px; white-space:nowrap;
  border-right:1px solid rgba(255,255,255,0.18);
}
@keyframes scroll-strip{
  from{transform:translateX(0);}
  to{transform:translateX(-50%);}
}
@media (prefers-reduced-motion: reduce){
  .strip-track{animation:none;}
}

@media (max-width:900px){
  .hero::after{background:linear-gradient(90deg,rgba(18,29,69,.98),rgba(18,29,69,.52));}
}
@media (max-width:560px){
  .hero-content{min-height:425px;padding-block:68px 56px;}
  .hero-kicker{margin-bottom:16px; font-size:13.5px;}
  .hero p.lead{margin-top:16px; font-size:16px;}
  .hero-actions{margin-top:26px; gap:10px;}
  .hero-actions .btn{flex:1 1 auto; justify-content:center; padding:14px 20px;}
  .strip{padding:14px 0;}
}
</style>
