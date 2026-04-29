<template>
  <div v-if="posts.length === 0" class="empty-state">
    <div class="empty-icon">📭</div>
    <p class="empty-text">暂无内容</p>
  </div>
  <div v-else class="waterfall">
    <PostCard
      v-for="post in posts"
      :key="post.id"
      :post="post"
      class="waterfall-item"
    />
  </div>
</template>

<script setup>
import PostCard from './PostCard.vue'

defineProps({
  posts: { type: Array, required: true },
})
</script>

<style scoped>
.waterfall {
  column-count: 2;
  column-gap: var(--card-gap);
  padding: var(--page-padding);
}

.waterfall-item {
  break-inside: avoid;
  margin-bottom: var(--card-gap);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.empty-text {
  color: var(--text-muted);
  font-size: var(--font-size-md);
}
</style>
