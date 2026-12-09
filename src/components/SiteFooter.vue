<script setup lang="ts">
const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
  <footer class="site-footer">
    <span>© {{ new Date().getFullYear() }} Mava Studio</span>
    <a :href="`${baseUrl}privacy/`">Privacy &amp; Cookies</a>
  </footer>
</template>
