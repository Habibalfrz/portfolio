<script setup>
import { computed, ref } from 'vue';
import { PROJECTS } from '../data/portfolio.js';
import ProjectSlider from './ProjectSlider.vue';

const props = defineProps({
  activeMode: {
    type: String,
    required: true,
  },
  projectOrder: {
    type: Array,
    required: true,
  },
  isSwitching: {
    type: Boolean,
    default: false,
  },
});

const openIds = ref(new Set());

const orderedProjects = computed(() =>
  props.projectOrder.map((id, idx) => ({
    ...PROJECTS[id],
    displayIndex: String(idx + 1).padStart(2, '0'),
  }))
);

function isOpen(id) {
  return openIds.value.has(id);
}

function toggleProject(id) {
  const next = new Set(openIds.value);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  openIds.value = next;
}
</script>

<template>
  <section class="section-block" id="work" aria-labelledby="sec-work-title">
    <div class="section-heading-row" v-reveal>
      <h2 class="section-heading" id="sec-work-title">Selected projects</h2>
    </div>

    <TransitionGroup
      name="project-reorder"
      tag="div"
      class="work-list lens-transition"
      :class="{ 'is-switching': isSwitching }"
    >
      <article
        v-for="(project, idx) in orderedProjects"
        :key="project.id"
        v-reveal="idx * 60"
        class="work-item"
        :data-open="String(isOpen(project.id))"
      >
        <ProjectSlider
          :images="project.images"
          :placeholder-slides="project.placeholderSlides"
          :project-name="project.name"
        />

        <div class="work-content">
          <div class="work-meta">
            <span>{{ project.year }}</span>
            <span class="meta-dot" aria-hidden="true">&middot;</span>
            <span class="work-status">{{ project.status }}</span>
          </div>

          <h3 class="work-title">{{ project.name }}</h3>
          <p class="work-framing">{{ project.framing[activeMode] }}</p>

          <p class="work-stack-line">
            {{ project.tags.join(' · ') }}
          </p>

          <div class="work-actions">
            <button
              type="button"
              class="spec-toggle-btn"
              :aria-expanded="String(isOpen(project.id))"
              :aria-controls="`project-spec-${project.id}`"
              @click="toggleProject(project.id)"
            >
              {{ isOpen(project.id) ? 'Hide notes' : 'Technical notes' }}
            </button>

            <template v-if="project.repoVisibility === 'public' && project.repoLinks && project.repoLinks.length">
              <a
                v-for="repo in project.repoLinks"
                :key="repo.url"
                :href="repo.url"
                target="_blank"
                rel="noopener noreferrer"
                class="repo-link"
              >
                {{ repo.label }}
              </a>
            </template>
            <a
              v-else-if="project.repoVisibility === 'public' && project.repoUrl"
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="repo-link"
            >
              Public Repo (GitHub)
            </a>
            <span
              v-else-if="project.repoVisibility === 'public'"
              class="repo-note repo-note--public"
              title="Set repoUrl in src/data/portfolio.js"
            >
              Public Repo (Add GitHub URL)
            </span>
            <span v-else class="repo-note">
              Private Repo
            </span>
          </div>

          <div class="spec-drawer" :id="`project-spec-${project.id}`">
            <div class="spec-drawer-inner">
              <div class="spec-drawer-notes">
                <div>
                  <h4 class="spec-detail-label">Context</h4>
                  <p class="spec-detail-text">{{ project.spec.context }}</p>
                </div>
                <div>
                  <h4 class="spec-detail-label">Architecture</h4>
                  <p class="spec-detail-text">{{ project.spec.architecture }}</p>
                </div>
                <div>
                  <h4 class="spec-detail-label">Outcome</h4>
                  <p class="spec-detail-text">{{ project.spec.impact }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </TransitionGroup>
  </section>
</template>
