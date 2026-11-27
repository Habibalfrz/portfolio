<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  placeholderSlides: {
    type: Array,
    default: () => [],
  },
  projectName: {
    type: String,
    required: true,
  },
});

const activeIndex = ref(0);
let touchStartX = 0;
let touchStartY = 0;

const slides = computed(() => {
  if (props.images && props.images.length > 0) {
    return props.images;
  }
  return props.placeholderSlides;
});

const total = computed(() => slides.value.length);

function goTo(index) {
  if (total.value <= 1) return;
  activeIndex.value = (index + total.value) % total.value;
}

function next() {
  goTo(activeIndex.value + 1);
}

function prev() {
  goTo(activeIndex.value - 1);
}

function onTouchStart(event) {
  if (!event.touches || event.touches.length === 0) return;
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
}

function onTouchEnd(event) {
  if (!event.changedTouches || event.changedTouches.length === 0) return;
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;

  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) {
      next();
    } else {
      prev();
    }
  }
}

function onKeydown(event) {
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    next();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    prev();
  }
}
</script>

<template>
  <div
    class="project-slider"
    tabindex="0"
    role="region"
    :aria-label="`${projectName} image gallery`"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
    @keydown="onKeydown"
  >
    <div class="slider-viewport">
      <div
        class="slider-track"
        :style="{ transform: `translateX(-${activeIndex * 100}%)` }"
      >
        <div
          v-for="(slide, idx) in slides"
          :key="idx"
          class="slider-slide"
        >
          <img
            v-if="slide.src"
            :src="slide.src"
            :alt="slide.alt || `${projectName} screenshot ${idx + 1}`"
            class="slider-img"
            :class="{ 'is-contain': slide.fit === 'contain' }"
            width="800"
            height="500"
            loading="lazy"
          >
          <div v-else class="media-placeholder">
            <span class="placeholder-tag">{{ slide.path }}</span>
            <p class="placeholder-hint">{{ slide.caption }}</p>
          </div>
        </div>
      </div>

      <template v-if="total > 1">
        <button
          type="button"
          class="slider-nav slider-nav--prev"
          aria-label="Previous slide"
          @click="prev"
        >
          <span aria-hidden="true">&lsaquo;</span>
        </button>
        <button
          type="button"
          class="slider-nav slider-nav--next"
          aria-label="Next slide"
          @click="next"
        >
          <span aria-hidden="true">&rsaquo;</span>
        </button>
      </template>
    </div>

    <div v-if="total > 1" class="slider-footer">
      <div class="slider-dots" role="tablist" aria-label="Slide pagination">
        <button
          v-for="(_, idx) in slides"
          :key="idx"
          type="button"
          class="slider-dot"
          :class="{ 'is-active': activeIndex === idx }"
          :aria-label="`Go to slide ${idx + 1}`"
          :aria-pressed="activeIndex === idx"
          @click="goTo(idx)"
        />
      </div>
      <span class="slider-counter">
        {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}
      </span>
    </div>
  </div>
</template>
