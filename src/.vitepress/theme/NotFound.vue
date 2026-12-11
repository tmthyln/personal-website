<script setup lang="ts">
import RecentPosts from "../../components/RecentPosts.vue";
</script>

<template>
  <section class="not-found">
    <p class="not-found-code">404</p>
    <h1 class="not-found-title">This page doesn't exist</h1>
    <p class="not-found-lead">
      It may have moved, or the link may be mistyped.
      Try the <a href="/">home page</a> or the <a href="/posts">blog</a>.
    </p>

    <h2 class="not-found-heading">Recent writing</h2>
    <RecentPosts :count="3"/>
  </section>
</template>

<style scoped>
.not-found {
  max-width: 48rem;
  padding: 1rem 0 0 1.5rem;
  border-left: 3px solid var(--brand-accent);
}

.not-found-code {
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--brand-accent);
  margin-bottom: 0.25rem;
}

.not-found .not-found-title {
  font-size: 2.25rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0 0 0.75rem;
  color: var(--bulma-text-strong);
}

.not-found-lead {
  font-size: 1.15rem;
  line-height: 1.65;
  color: var(--bulma-text);
}

.not-found .not-found-heading {
  margin-top: 2.5em;
  margin-bottom: 1em;
}
</style>
