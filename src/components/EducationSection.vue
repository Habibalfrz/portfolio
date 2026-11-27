<script setup>
import { EDUCATION, IDENTITY } from '../data/portfolio.js';
</script>

<template>
  <section class="section-block" id="contact" aria-labelledby="sec-edu-title">
    <div class="closing-grid">
      <div class="edu-block" v-reveal>
        <h2 class="section-heading" id="sec-edu-title">Education</h2>
        <div class="edu-meta">{{ EDUCATION.date }}</div>
        <h3 class="note-title">{{ EDUCATION.title }}</h3>
        <p class="note-desc">{{ EDUCATION.coursework }}</p>

        <ul class="cert-list">
          <li v-for="cert in EDUCATION.certifications" :key="cert.name" class="cert-item">
            <span>{{ cert.name }}</span>
            <span class="cert-code">{{ cert.code }}</span>
          </li>
        </ul>
      </div>

      <div class="contact-block" v-reveal="90">
        <h2 class="section-heading">Let's talk</h2>
        <p class="contact-lead">
          I'm available for software engineering, infrastructure, or systems roles, as well as select freelance builds.
        </p>

        <div class="contact-details">
          <a :href="`mailto:${IDENTITY.email}`" class="contact-email">{{ IDENTITY.email }}</a>
          <span class="contact-phone">{{ IDENTITY.phone }}</span>
        </div>

        <div class="contact-actions">
          <a :href="`mailto:${IDENTITY.email}`" class="btn-primary">Send Email</a>
          <a
            v-if="IDENTITY.resumeUrl"
            :href="IDENTITY.resumeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-link"
          >
            View My Resume
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
