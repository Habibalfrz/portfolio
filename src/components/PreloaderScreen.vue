<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { IDENTITY } from '../data/portfolio.js';

const emit = defineEmits(['complete']);

const isExpanded = ref(false);
const isLeaving = ref(false);
const isDone = ref(false);

let expandTimer = null;
let leaveTimer = null;
let doneTimer = null;

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    isDone.value = true;
    emit('complete');
    return;
  }

  expandTimer = requestAnimationFrame(() => {
    isExpanded.value = true;
  });

  leaveTimer = setTimeout(() => {
    isLeaving.value = true;
    emit('complete');
    doneTimer = setTimeout(() => {
      isDone.value = true;
    }, 340);
  }, 720);
});

onBeforeUnmount(() => {
  if (expandTimer) cancelAnimationFrame(expandTimer);
  if (leaveTimer) clearTimeout(leaveTimer);
  if (doneTimer) clearTimeout(doneTimer);
});
</script>

<template>
  <div
    v-if="!isDone"
    class="preloader"
    :class="{ 'is-expanded': isExpanded, 'is-leaving': isLeaving }"
    aria-hidden="true"
  >
    <div class="preloader-inner">
      <span class="preloader-name">{{ IDENTITY.name }}</span>
      <div class="preloader-line-wrap">
        <div class="preloader-line" />
      </div>
    </div>
  </div>
</template>
