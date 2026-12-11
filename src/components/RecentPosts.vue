<script setup lang="ts">
import {computed} from "vue";
import {data as posts} from "../posts.data.ts";

const props = withDefaults(defineProps<{
    count?: number,
}>(), {
    count: 3,
});

function parseDate(date: Date | string): Date {
    if (typeof date !== 'string') return new Date(date);
    const [y, m, d] = date.split('-').map(s => parseInt(s));
    return new Date(y, m - 1, d);
}

const recent = computed(() => posts.slice(0, props.count).map(post => ({
    url: post.url,
    title: (post.frontmatter.title ?? '').split('|')[0].trim(),
    description: post.frontmatter.description,
    date: parseDate(post.frontmatter.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }),
})));
</script>

<template>
  <div class="recent-posts">
    <a v-for="post in recent" :key="post.url" :href="post.url" class="recent-post">
      <span class="recent-post-date">{{ post.date }}</span>
      <span class="recent-post-body">
        <span class="recent-post-title">{{ post.title }}</span>
        <span v-if="post.description" class="recent-post-description">{{ post.description }}</span>
      </span>
    </a>
    <a href="/posts" class="recent-posts-all">All posts &rarr;</a>
  </div>
</template>

<style scoped>
.recent-posts {
  display: flex;
  flex-direction: column;
}

.recent-post {
  display: flex;
  gap: 1.5rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--bulma-border-weak);
  color: inherit;
  text-decoration: none;
}

.recent-post:first-child {
  padding-top: 0;
}

.recent-post-date {
  flex: 0 0 7rem;
  font-size: 0.85rem;
  color: var(--bulma-text-weak);
  padding-top: 0.2rem;
  font-variant-numeric: tabular-nums;
}

.recent-post-body {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.recent-post-title {
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--bulma-text-strong);
  transition: color 0.15s ease;
}

.recent-post:hover .recent-post-title {
  color: var(--brand-accent);
}

.recent-post-description {
  color: var(--bulma-text);
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.recent-posts-all {
  align-self: flex-start;
  margin-top: 1rem;
  font-weight: 500;
}

@media (max-width: 600px) {
  .recent-post {
    flex-direction: column;
    gap: 0.25rem;
  }

  .recent-post-date {
    flex-basis: auto;
    padding-top: 0;
  }
}
</style>
