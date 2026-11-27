<script setup>
import { EXPERIENCE, LEADERSHIP } from '../data/portfolio.js';
</script>

<template>
  <section class="section-block" id="experience" aria-labelledby="sec-exp-title">
    <div class="section-heading-row" v-reveal>
      <h2 class="section-heading" id="sec-exp-title">Where I've worked</h2>
    </div>

    <div class="exp-list">
      <article v-for="(entry, idx) in EXPERIENCE" :key="entry.org" v-reveal="idx * 70" class="exp-row">
        <div class="exp-header-col">
          <h3 class="exp-org">{{ entry.org }}</h3>
          <p class="exp-subline">{{ entry.location }} &middot; {{ entry.date }}</p>
        </div>

        <div class="exp-detail-col">
          <div class="exp-roles" :class="{ 'exp-roles--multi': entry.roles.length > 1 }">
            <div
              v-for="(role, rIdx) in entry.roles"
              :key="role.title"
              class="exp-role-item"
              :class="{ 'is-current': rIdx === 0 }"
            >
              <h4 class="exp-role-title">{{ role.title }}</h4>
              <span v-if="role.period" class="exp-role-period">{{ role.period }}</span>
            </div>
          </div>

          <ul class="exp-bullets">
            <li v-for="bullet in entry.bullets" :key="bullet">{{ bullet }}</li>
          </ul>
        </div>
      </article>
    </div>

    <div class="leadership-row" aria-label="Teaching and Leadership">
      <article v-for="(item, idx) in LEADERSHIP" :key="item.title" v-reveal="idx * 80" class="leadership-note">
        <div class="note-meta">
          <span>{{ item.label }}</span>
          <span>{{ item.date }}</span>
        </div>
        <h3 class="note-title">{{ item.title }}</h3>
        <p class="note-desc">{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
