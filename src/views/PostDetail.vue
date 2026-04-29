<template>
  <div class="detail-page" v-if="post">
    <button class="back-btn" @click="goBack">← 返回</button>

    <div class="detail-image">
      <img :src="post.imageUrl" :alt="post.title" @error="e => e.target.style.display = 'none'" />
      <div v-if="imgFailed" class="img-fallback"></div>
    </div>

    <div class="detail-body">
      <h1 class="detail-title">{{ post.title }}</h1>

      <div class="detail-author">
        <img
          :src="post.authorAvatar"
          :alt="post.authorName"
          class="detail-author-avatar"
          @error="e => e.target.src = defaultAvatar(post.authorName)"
        />
        <div>
          <div class="detail-author-name">{{ post.authorName }}</div>
          <div class="detail-time">{{ formatTime(post.createdAt) }}</div>
        </div>
      </div>

      <p class="detail-content">{{ post.content }}</p>

      <div class="detail-actions">
        <button class="action-btn like-action" @click="handleLike">
          <span class="heart" :class="{ liked: liked }">{{ liked ? '❤' : '♡' }}</span>
          <span>{{ post.likedBy.length }}</span>
        </button>
        <span class="action-info">💬 {{ (post.comments || []).length }} 条评论</span>
      </div>
    </div>

    <div class="divider"></div>

    <!-- Comments -->
    <div class="comments-section">
      <h3 class="comments-title">评论 ({{ (post.comments || []).length }})</h3>

      <div v-if="(post.comments || []).length === 0" class="no-comments">
        <p>暂无评论，来说两句吧</p>
      </div>

      <div
        v-for="comment in (post.comments || [])"
        :key="comment.id"
        class="comment-item"
      >
        <div class="comment-avatar">{{ comment.username[0] }}</div>
        <div class="comment-body">
          <div class="comment-header">
            <span class="comment-username">{{ comment.username }}</span>
            <span class="comment-time">{{ formatTime(comment.createdAt) }}</span>
          </div>
          <p class="comment-content">{{ comment.content }}</p>
        </div>
      </div>
    </div>

    <!-- Add Comment -->
    <div class="comment-form" v-if="isLoggedIn">
      <input
        v-model="commentText"
        type="text"
        class="comment-input"
        placeholder="写下你的评论..."
        @keyup.enter="submitComment"
      />
      <button class="comment-submit" :disabled="!commentText.trim()" @click="submitComment">
        发送
      </button>
    </div>
    <div class="comment-form" v-else>
      <p class="login-hint" @click="goProfile">登录后即可发表评论</p>
    </div>
  </div>

  <div v-else class="not-found">
    <p>帖子不存在</p>
    <button class="back-btn" @click="goBack">← 返回首页</button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePosts } from '../composables/usePosts.js'
import { useAuth } from '../composables/useAuth.js'
import { formatRelativeTime, getDefaultAvatar } from '../utils/helpers.js'

const route = useRoute()
const router = useRouter()
const { getPostById, toggleLike, addComment } = usePosts()
const { currentUser, isLoggedIn } = useAuth()

const post = computed(() => getPostById(route.params.id))
const commentText = ref('')
const imgFailed = ref(false)

const liked = computed(() => {
  if (!currentUser.value || !post.value) return false
  return post.value.likedBy.includes(currentUser.value.id)
})

function handleLike() {
  if (post.value) toggleLike(post.value.id)
}

function submitComment() {
  if (!post.value || !commentText.value.trim()) return
  const result = addComment(post.value.id, commentText.value)
  if (result.success) {
    commentText.value = ''
  }
}

function goBack() {
  router.push('/')
}

function goProfile() {
  router.push('/profile')
}

function formatTime(iso) {
  return formatRelativeTime(iso)
}

function defaultAvatar(name) {
  return getDefaultAvatar(name)
}
</script>

<style scoped>
.detail-page {
  padding-top: var(--topnav-height);
  padding-bottom: 80px;
  min-height: 100vh;
}

.back-btn {
  padding: 10px var(--page-padding);
  font-size: var(--font-size-md);
  color: var(--text-secondary);
  transition: color 0.15s;
}
.back-btn:hover {
  color: var(--text-primary);
}

.detail-image {
  width: 100%;
  background: var(--bg-tertiary);
  position: relative;
}

.detail-image img {
  width: 100%;
  display: block;
  max-height: 500px;
  object-fit: cover;
}

.img-fallback {
  width: 100%;
  height: 300px;
  background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
}

.detail-body {
  padding: var(--page-padding);
}

.detail-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 12px;
}

.detail-author {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.detail-author-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg-tertiary);
}

.detail-author-name {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  font-weight: 500;
}

.detail-time {
  font-size: var(--font-size-xs);
  color: var(--text-muted);
  margin-top: 2px;
}

.detail-content {
  font-size: var(--font-size-md);
  color: var(--text-secondary);
  line-height: 1.8;
  white-space: pre-wrap;
  margin-bottom: 16px;
}

.detail-actions {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 8px 0;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: var(--bg-tertiary);
  border-radius: 20px;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  transition: background 0.15s;
}
.action-btn:hover {
  background: var(--bg-hover);
}

.heart {
  font-size: 16px;
  color: var(--heart-inactive);
  transition: color 0.2s;
  line-height: 1;
}
.heart.liked {
  color: var(--heart-active);
}

.action-info {
  font-size: var(--font-size-sm);
  color: var(--text-muted);
}

.divider {
  height: 1px;
  background: var(--divider);
  margin: 0 var(--page-padding);
}

.comments-section {
  padding: var(--page-padding);
}

.comments-title {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.no-comments {
  text-align: center;
  padding: 30px 0;
  color: var(--text-muted);
  font-size: var(--font-size-sm);
}

.comment-item {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.comment-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  flex-shrink: 0;
}

.comment-body {
  flex: 1;
  min-width: 0;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.comment-username {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  font-weight: 500;
}

.comment-time {
  font-size: 10px;
  color: var(--text-muted);
}

.comment-content {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  line-height: 1.5;
  word-break: break-all;
}

.comment-form {
  position: fixed;
  bottom: 0;
  width: 100%;
  max-width: var(--max-width);
  padding: 10px var(--page-padding);
  background: var(--bg-secondary);
  border-top: 1px solid var(--divider);
  display: flex;
  gap: 10px;
  align-items: center;
  padding-bottom: env(safe-area-inset-bottom, 10px);
}

.comment-input {
  flex: 1;
  padding: 8px 12px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  color: var(--text-primary);
  font-size: var(--font-size-sm);
}
.comment-input:focus {
  border-color: var(--accent);
}

.comment-submit {
  padding: 8px 16px;
  background: var(--accent);
  color: #fff;
  font-size: var(--font-size-sm);
  font-weight: 600;
  border-radius: 20px;
  transition: background 0.15s;
  flex-shrink: 0;
}
.comment-submit:hover:not(:disabled) {
  background: var(--accent-hover);
}
.comment-submit:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.login-hint {
  width: 100%;
  text-align: center;
  color: var(--accent);
  font-size: var(--font-size-sm);
  cursor: pointer;
}

.not-found {
  padding-top: calc(var(--topnav-height) + 60px);
  text-align: center;
  color: var(--text-muted);
}

.not-found .back-btn {
  margin-top: 16px;
}
</style>
