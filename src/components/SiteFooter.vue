<script setup lang="ts">
import studio from "../data/studio.json";
const baseUrl = import.meta.env.BASE_URL;
</script>
<template>
  <footer class="site-footer"><div class="shell footer-inner">
    <span>© {{ new Date().getFullYear() }} {{ studio.name }} · {{ studio.country }}</span>
    <a :href="`${baseUrl}privacy/`">Privacy &amp; Cookies</a>
  </div></footer>
</template>
