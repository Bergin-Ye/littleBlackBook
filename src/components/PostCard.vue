<template>
  <div class="card" @click="goDetail">
    <div class="card-img-wrapper">
      <img
        :src="post.imageUrl"
        :alt="post.title"
        loading="lazy"
        @error="handleImgError"
      />
      <div v-if="imgFailed" class="img-fallback"></div>
    </div>
    <div class="card-body">
      <h3 class="card-title">{{ post.title }}</h3>
      <div class="card-author">
        <img
          :src="post.authorAvatar"
          :alt="post.authorName"
          class="author-avatar"
          loading="lazy"
          @error="e => e.target.src = defaultAvatar(post.authorName)"
        />
        <span class="author-name">{{ post.authorName }}</span>
      </div>
      <div class="card-footer">
        <div class="tags">
          <span v-if="categoryLabel" class="tag">{{ categoryLabel }}</span>
        </div>
        <button class="like-btn" @click.stop="handleLike">
          <span class="heart" :class="{ liked: liked }">{{ liked ? '❤' : '♡' }}</span>
          <span class="like-count">{{ post.likedBy.length }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePosts } from '../composables/usePosts.js'
import { useAuth } from '../composables/useAuth.js'
import { getDefaultAvatar } from '../utils/helpers.js'

const router = useRouter()

const props = defineProps({
  post: { type: Object, required: true },
})

const { toggleLike } = usePosts()
const { currentUser } = useAuth()

const imgFailed = ref(false)

const categoryMap = {
  fashion: '穿搭', food: '美食', beauty: '美妆', tech: '数码',
  home: '家居', travel: '旅行', fitness: '健身',
}
const categoryLabel = computed(() => categoryMap[props.post.category] || '')

const liked = computed(() => {
  if (!currentUser.value) return false
  return props.post.likedBy.includes(currentUser.value.id)
})

function goDetail() {
  router.push(`/post/${props.post.id}`)
}

function handleLike() {
  toggleLike(props.post.id)
}

function handleImgError(e) {
  imgFailed.value = true
}

function defaultAvatar(name) {
  return getDefaultAvatar(name)
}
</script>

<style scoped>
.card {
  display: inline-block;
  width: 100%;
  background: var(--bg-secondary);
  border-radius: var(--border-radius);
  overflow: hidden;
  transition: transform 0.15s;
}
.card:active {
  transform: scale(0.98);
}

.card-img-wrapper {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--bg-tertiary);
}

.card-img-wrapper img {
  width: 100%;
  display: block;
  min-height: 100px;
}

.img-fallback {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
}

.card-body {
  padding: 8px 10px 10px;
}

.card-title {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 6px;
  font-weight: 500;
}

.card-author {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.author-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg-tertiary);
}

.author-name {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tags {
  display: flex;
  gap: 4px;
  flex: 1;
  overflow: hidden;
}

.tag {
  font-size: 10px;
  color: var(--text-muted);
  background: var(--bg-tertiary);
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
}

.like-btn {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 2px 4px;
  border-radius: 4px;
  transition: background 0.15s;
  flex-shrink: 0;
}
.like-btn:hover {
  background: var(--bg-hover);
}

.heart {
  font-size: 14px;
  color: var(--heart-inactive);
  transition: color 0.2s;
  line-height: 1;
}
.heart.liked {
  color: var(--heart-active);
}

.like-count {
  font-size: var(--font-size-xs);
  color: var(--text-muted);
}
</style>
