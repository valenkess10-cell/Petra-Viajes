<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import DestinosSection from './components/DestinosSection.vue'
import PlanificadorSection from './components/PlanificadorSection.vue'
import WhySection from './components/WhySection.vue'
import ProcessSection from './components/ProcessSection.vue'
import ContactoSection from './components/ContactoSection.vue'
import UbicacionSection from './components/UbicacionSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <DestinosSection />
    <PlanificadorSection />
    <WhySection />
    <ProcessSection />
    <ContactoSection />
    <UbicacionSection />
  </main>
  <SiteFooter />
</template>
