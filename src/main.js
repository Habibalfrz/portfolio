import { createApp } from 'vue';
import './assets/styles.css';
import App from './App.vue';
import { revealDirective } from './directives/reveal.js';

const app = createApp(App);
app.directive('reveal', revealDirective);
app.mount('#app');
