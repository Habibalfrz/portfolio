<script setup>
defineProps({
  modeData: {
    type: Object,
    required: true,
  },
  isSwitching: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <section class="section-block" id="capabilities" aria-labelledby="sec-capabilities-title">
    <div class="section-heading-row" v-reveal>
      <h2 class="section-heading" id="sec-capabilities-title">How I work</h2>
    </div>

    <div class="capabilities-grid lens-transition" :class="{ 'is-switching': isSwitching }">
      <article
        v-for="(pillar, idx) in modeData.pillars"
        :key="pillar.title"
        v-reveal="idx * 70"
        class="capability-col"
        :class="{ 'capability-col--core': pillar.role === 'core' }"
      >
        <span class="capability-kicker">{{ pillar.label }}</span>
        <h3 class="capability-title">{{ pillar.title }}</h3>
        <p class="capability-scope">{{ pillar.scope }}</p>
        <ul class="capability-list">
          <li v-for="item in pillar.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>
