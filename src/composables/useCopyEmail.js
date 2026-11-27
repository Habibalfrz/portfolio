import { ref } from 'vue';
import { IDENTITY } from '../data/portfolio.js';

export function useCopyEmail(defaultLabel = 'Email [Copy]') {
  const label = ref(defaultLabel);
  let timer = null;

  async function copyEmail() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(IDENTITY.email);
      } else {
        const input = document.createElement('input');
        input.value = IDENTITY.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }

      label.value = '[COPIED ✓]';
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        label.value = defaultLabel;
      }, 1500);
    } catch (_) {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  }

  return { label, copyEmail };
}
