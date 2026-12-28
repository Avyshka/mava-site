<script setup lang="ts">
import SiteHeader from "../../components/SiteHeader.vue";
import SiteFooter from "../../components/SiteFooter.vue";
import {getGameById} from "../../lib/games";
import {getGameIdFromPath} from "../../lib/path";
const baseUrl = import.meta.env.BASE_URL;
const game = getGameById(getGameIdFromPath() ?? "");
</script>

<template>
  <SiteHeader />
  <main v-if="game" class="shell game-landing-page" :style="{ '--game-accent': game.accentColor }">
    <a class="back-link" :href="`${baseUrl}#games`">← All games</a>
    <section class="game-landing-grid">
      <div class="game-copy">
        <p class="eyebrow">{{ game.subtitle }}</p>
        <h1>{{ game.title }}<span class="accent-dot">.</span></h1>
        <p class="description">{{ game.description }}</p>
        <div class="game-tags"><span v-for="tag in game.tags" :key="tag">{{ tag }}</span></div>
        <div class="platforms" v-if="game.platforms.length">
          <a v-for="platform in game.platforms" :key="platform.url" class="button primary" :href="platform.url" target="_blank" rel="noopener noreferrer">Play on {{ platform.name }} ↗</a>
        </div>
        <p v-else class="release-note"><span class="status-indicator"></span>{{ game.status }} · Partner platform links will appear here when available.</p>
      </div>
      <div class="game-cover"><img :src="`${baseUrl}${game.heroImage}`" :alt="`${game.title} cover art`" /></div>
    </section>
    <div class="game-info-grid">
      <section class="info-panel"><h2>How to play</h2><ul><li v-for="item in game.controls" :key="item">{{ item }}</li></ul></section>
      <section class="info-panel"><h2>Features</h2><ul><li v-for="item in game.features" :key="item">{{ item }}</li></ul></section>
    </div>
  </main>
  <main v-else class="shell game-landing-page"><h1>Game not found.</h1><a class="back-link" :href="`${baseUrl}#games`">← All games</a></main>
  <SiteFooter />
</template>
