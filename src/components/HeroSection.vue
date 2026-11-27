<script setup>
import { IDENTITY, MODE_OPTIONS } from '../data/portfolio.js';

defineProps({
  activeMode: {
    type: String,
    required: true,
  },
  modeData: {
    type: Object,
    required: true,
  },
  isSwitching: {
    type: Boolean,
    default: false,
  },
  ready: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['select-mode']);
</script>

<template>
  <section class="hero-section" :class="{ 'is-ready': ready }" aria-labelledby="hero-headline">
    <div class="hero-grid">
      <div>
        <div class="lens-tabs hero-enter hero-enter--1" role="group" aria-label="View portfolio by engineering lens">
          <span class="lens-prefix">Focus:</span>
          <button
            v-for="option in MODE_OPTIONS"
            :key="option.id"
            type="button"
            class="lens-tab"
            :aria-pressed="activeMode === option.id"
            @click="emit('select-mode', option.id)"
          >
            {{ option.label }}
          </button>
        </div>

        <div class="lens-transition hero-enter hero-enter--2" :class="{ 'is-switching': isSwitching }">
          <h1 class="hero-headline" id="hero-headline">
            {{ modeData.headline }}
          </h1>
          <p class="hero-summary">
            {{ modeData.summary }}
          </p>
        </div>

        <div class="hero-actions hero-enter hero-enter--3">
          <a href="#work" class="btn-primary">See Selected Work</a>
          <a
            v-if="IDENTITY.resumeUrl"
            :href="IDENTITY.resumeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-link"
          >
            View My Resume
          </a>
          <span
            v-else
            class="btn-link is-placeholder"
            title="Set resumeUrl in src/data/portfolio.js"
          >
            View My Resume (Add GDrive Link)
          </span>
          <a
            v-if="IDENTITY.githubUrl"
            :href="IDENTITY.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-link"
          >
            GitHub
          </a>
          <a
            v-if="IDENTITY.linkedinUrl"
            :href="IDENTITY.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-link"
          >
            LinkedIn
          </a>
        </div>

        <dl class="hero-facts hero-enter hero-enter--4">
          <div class="fact-item">
            <dt class="fact-label">Based in</dt>
            <dd class="fact-value">{{ IDENTITY.location }}</dd>
          </div>
          <div class="fact-item">
            <dt class="fact-label">Building since</dt>
            <dd class="fact-value">{{ IDENTITY.experienceSince }}</dd>
          </div>
          <div class="fact-item">
            <dt class="fact-label">Availability</dt>
            <dd class="fact-value">{{ IDENTITY.availability }}</dd>
          </div>
        </dl>
      </div>

      <div class="portrait-frame hero-enter hero-enter--3">
        <img
          v-if="IDENTITY.portraitSrc"
          :src="IDENTITY.portraitSrc"
          :alt="IDENTITY.portraitAlt"
          class="portrait-img"
          width="480"
          height="600"
          fetchpriority="high"
        >
        <div v-else class="media-placeholder">
          <span class="placeholder-tag">/images/profile/avatar.jpg</span>
          <p class="placeholder-hint">Portrait photo slot (4:5)</p>
        </div>
      </div>
    </div>
  </section>
</template>
