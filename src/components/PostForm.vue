<template>
  <div class="post-form">
    <h2 class="form-title">发布新笔记</h2>

    <div class="form-group">
      <label class="form-label">标题</label>
      <input
        v-model="title"
        type="text"
        class="form-input"
        placeholder="输入标题..."
        maxlength="60"
      />
    </div>

    <div class="form-group">
      <label class="form-label">内容</label>
      <textarea
        v-model="content"
        class="form-textarea"
        placeholder="分享你的想法..."
        rows="5"
        maxlength="2000"
      ></textarea>
    </div>

    <div class="form-group">
      <label class="form-label">图片链接（可选）</label>
      <input
        v-model="imageUrl"
        type="text"
        class="form-input"
        placeholder="粘贴图片URL..."
      />
      <div v-if="imageUrl.trim()" class="image-preview">
        <img :src="imageUrl" @error="e => e.target.style.display = 'none'" />
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">分类</label>
      <select v-model="category" class="form-select">
        <option v-for="c in categories" :key="c.key" :value="c.key">
          {{ c.label }}
        </option>
      </select>
    </div>

    <p v-if="error" class="form-error">{{ error }}</p>
    <p v-if="successMsg" class="form-success">{{ successMsg }}</p>

    <button
      class="submit-btn"
      :disabled="!title.trim() || submitting"
      @click="handleSubmit"
    >
      {{ submitting ? '发布中...' : '发布' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePosts } from '../composables/usePosts.js'
import { categories } from '../utils/seedData.js'

const router = useRouter()
const { createPost } = usePosts()

const title = ref('')
const content = ref('')
const imageUrl = ref('')
const category = ref('fashion')
const error = ref('')
const successMsg = ref('')
const submitting = ref(false)

async function handleSubmit() {
  error.value = ''
  successMsg.value = ''

  const result = createPost({
    title: title.value,
    content: content.value,
    imageUrl: imageUrl.value,
    category: category.value,
  })

  if (!result.success) {
    error.value = result.error
    return
  }

  successMsg.value = '发布成功！正在跳转...'
  submitting.value = true

  setTimeout(() => {
    title.value = ''
    content.value = ''
    imageUrl.value = ''
    category.value = 'fashion'
    submitting.value = false
    successMsg.value = ''
    router.push('/')
  }, 800)
}
</script>

<style scoped>
.post-form {
  padding: var(--page-padding);
  max-width: 480px;
  margin: 0 auto;
}

.form-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: 6px;
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: 10px 12px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  color: var(--text-primary);
  font-size: var(--font-size-md);
  transition: border-color 0.15s;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  border-color: var(--accent);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
  line-height: 1.6;
}

.form-select {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23666' fill='none' stroke-width='1.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
}

.image-preview {
  margin-top: 8px;
  border-radius: var(--border-radius);
  overflow: hidden;
  max-height: 200px;
  background: var(--bg-tertiary);
}

.image-preview img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.form-error {
  color: #ff6b6b;
  font-size: var(--font-size-sm);
  margin-bottom: 12px;
}

.form-success {
  color: #51cf66;
  font-size: var(--font-size-sm);
  margin-bottom: 12px;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background: var(--accent);
  color: #fff;
  font-size: var(--font-size-lg);
  font-weight: 600;
  border-radius: var(--border-radius);
  transition: background 0.15s;
}
.submit-btn:hover:not(:disabled) {
  background: var(--accent-hover);
}
.submit-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
