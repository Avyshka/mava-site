<script setup lang="ts">
const baseUrl = import.meta.env.BASE_URL;
</script>
<template>
  <footer class="site-footer"><div class="shell footer-inner">
    <span>© {{ new Date().getFullYear() }} Mava Studio AB · Sweden</span>
    <a :href="`${baseUrl}privacy/`">Privacy &amp; Cookies</a>
  </div></footer>
</template>
