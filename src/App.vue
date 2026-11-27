<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { MODES, VALID_MODES } from './data/portfolio.js';
import PreloaderScreen from './components/PreloaderScreen.vue';
import TopBar from './components/TopBar.vue';
import HeroSection from './components/HeroSection.vue';
import CapabilityMatrix from './components/CapabilityMatrix.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import ExperienceSection from './components/ExperienceSection.vue';
import EducationSection from './components/EducationSection.vue';
import SiteFooter from './components/SiteFooter.vue';

function getInitialMode() {
  const params = new URLSearchParams(window.location.search);
  const paramMode = params.get('mode');
  return VALID_MODES.includes(paramMode) ? paramMode : 'software';
}

const activeMode = ref(getInitialMode());
const isSwitching = ref(false);
const isAppReady = ref(false);
let switchTimer = null;

const modeData = computed(() => MODES[activeMode.value]);

function syncDocumentMode(mode) {
  document.documentElement.setAttribute('data-mode', mode);
}

function syncUrlMode(mode) {
  const url = new URL(window.location.href);
  url.searchParams.set('mode', mode);
  window.history.replaceState(null, '', url.toString());
}

function selectMode(nextMode) {
  if (!VALID_MODES.includes(nextMode) || nextMode === activeMode.value) return;

  syncDocumentMode(nextMode);
  syncUrlMode(nextMode);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    activeMode.value = nextMode;
    return;
  }

  if (switchTimer) clearTimeout(switchTimer);
  isSwitching.value = true;

  switchTimer = setTimeout(() => {
    activeMode.value = nextMode;
    isSwitching.value = false;
  }, 90);
}

onMounted(() => {
  syncDocumentMode(activeMode.value);
});

onBeforeUnmount(() => {
  if (switchTimer) clearTimeout(switchTimer);
});
</script>

<template>
  <PreloaderScreen @complete="isAppReady = true" />
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <TopBar />

  <main id="main-content" class="container">
    <HeroSection
      :active-mode="activeMode"
      :mode-data="modeData"
      :is-switching="isSwitching"
      :ready="isAppReady"
      @select-mode="selectMode"
    />
    <CapabilityMatrix :mode-data="modeData" :is-switching="isSwitching" />
    <ProjectsSection
      :active-mode="activeMode"
      :project-order="modeData.projectOrder"
      :is-switching="isSwitching"
    />
    <ExperienceSection />
    <EducationSection />
  </main>

  <SiteFooter />
</template>
