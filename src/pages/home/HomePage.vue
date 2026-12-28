<script setup lang="ts">
import SiteHeader from "../../components/SiteHeader.vue";
import SiteFooter from "../../components/SiteFooter.vue";
import {games} from "../../lib/games";
import studio from "../../data/studio.json";

const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
  <SiteHeader />
  <main class="shell home-page">
    <section class="hero">
      <div>
        <p class="eyebrow">Independent game studio · Sweden</p>
        <h1>Small games. <span>Big fun.</span></h1>
        <p class="description">We make playful web games with simple rules, expressive worlds and a little challenge in every session.</p>
        <a class="button primary" href="#games">Explore our games <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section id="games" class="games-section">
      <div class="section-heading"><h2>Our games<span class="accent-dot">.</span></h2></div>
      <div class="games">
        <a v-for="game in games" :key="game.id" class="game-card" :href="`${baseUrl}projects/${game.id}/`" :style="{ '--game-accent': game.accentColor }">
          <div class="game-card-cover"><img :src="`${baseUrl}${game.cover}`" :alt="`${game.title} cover art`" /></div>
          <div class="game-card-body">
            <div class="card-kicker">
              <span>{{ game.tags[0] }}</span>
              <span class="status" :class="{ 'status--released': game.status === 'Released', 'status--coming-soon': game.status === 'Coming Soon' }">{{ game.status }}</span>
            </div>
            <div class="card-title"><h3>{{ game.title }}</h3><span class="card-arrow" aria-hidden="true">↗</span></div>
            <p>{{ game.descriptionShort }}</p>
            <div v-if="game.platforms.length" class="card-platforms">
              <span class="card-platforms-label">Available on</span>
              <span v-for="platform in game.platforms" :key="platform.url" class="card-platform">{{ platform.name }}</span>
            </div>
          </div>
        </a>
      </div>
    </section>
    <section id="about" class="about-section">
      <div><p class="eyebrow">About us</p><h2>Made with care.<br/>Built for play<span class="accent-dot">.</span></h2></div>
      <div><p>{{ studio.name }} is an independent game studio based in {{ studio.country }}. We focus on accessible games with rewarding mechanics, distinctive art and thoughtful sound.</p><p>Our games are designed for the web and distributed through partner gaming platforms.</p></div>
    </section>
    <section id="contact" class="contact-section">
      <div><h2>Let's talk<span class="accent-dot">.</span></h2><p>Publishing, partnerships and everything in between.</p></div>
      <a class="button primary" :href="`mailto:${studio.contactEmail}`">Contact us <span aria-hidden="true">↗</span></a>
    </section>
  </main>
  <SiteFooter />
</template>
