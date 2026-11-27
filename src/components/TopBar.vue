<script setup>
import { IDENTITY } from '../data/portfolio.js';
</script>

<template>
  <header class="site-header" id="top">
    <div class="container header-inner">
      <a href="#top" class="brand-link">{{ IDENTITY.name }}</a>

      <nav class="header-nav" aria-label="Primary Navigation">
        <a href="#capabilities" class="nav-link">Capabilities</a>
        <a href="#work" class="nav-link">Work</a>
        <a href="#experience" class="nav-link">Experience</a>
        <a href="#contact" class="nav-link">Contact</a>
      </nav>
    </div>
  </header>
</template>
