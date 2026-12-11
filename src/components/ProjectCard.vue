<script setup lang="ts">
import {faGithub, faNpm} from "@fortawesome/free-brands-svg-icons";
import {faArrowUpRightFromSquare} from "@fortawesome/free-solid-svg-icons";

defineProps<{
    title: string,
    /** Basename of the preview pair in /projects: `<image>-light.webp` and `<image>-dark.webp`. */
    image: string,
    /** Alt text describing what the preview shows. */
    alt: string,
    site?: string,
    repo?: string,
    /** npm package name. */
    npm?: string,
}>();
</script>

<template>
  <div class="card project-card">
    <div class="project-card-image">
      <picture>
        <source :srcset="`/projects/${image}-dark.webp`" media="(prefers-color-scheme: dark)">
        <img :src="`/projects/${image}-light.webp`" :alt="alt" width="1200" height="750" loading="lazy">
      </picture>
    </div>
    <div class="card-content">
      <h3 class="title is-5">{{ title }}</h3>
      <p><slot/></p>
      <div v-if="site || repo || npm || $slots.links" class="project-card-links">
        <a v-if="site" :href="site">
          <FontAwesomeIcon :icon="faArrowUpRightFromSquare" class="mr-1 fa-xs"/>
          {{ site.replace(/^https?:\/\//, '').replace(/\/$/, '') }}
        </a>
        <a v-if="repo" :href="repo">
          <FontAwesomeIcon :icon="faGithub" class="mr-1"/>
          GitHub
        </a>
        <a v-if="npm" :href="`https://www.npmjs.com/package/${npm}`">
          <FontAwesomeIcon :icon="faNpm" class="mr-1"/>
          npm
        </a>
        <slot name="links"/>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.project-card-image {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-bottom: 1px solid var(--bulma-border-weak);
  background-color: var(--bulma-scheme-main-bis);
}

.project-card-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
}

.card-content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.project-card-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  margin-top: auto;
  padding-top: 1rem;
  font-size: 0.9rem;
  font-weight: 500;
}
</style>
