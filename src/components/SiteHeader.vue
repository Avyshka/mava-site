<script setup lang="ts">
const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" :href="baseUrl" aria-label="Mava Studio AB home">
        <img :src="`${baseUrl}images/logo.png`" alt="Mava Studio AB" width="106" height="51" />
      </a>
      <nav aria-label="Main navigation">
        <a :href="`${baseUrl}#games`">Games</a>
        <a :href="`${baseUrl}#about`">About</a>
        <a class="nav-contact" :href="`${baseUrl}#contact`">Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>
</template>
