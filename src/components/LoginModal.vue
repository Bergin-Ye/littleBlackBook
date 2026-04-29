<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <div class="modal-tabs">
        <button
          class="modal-tab"
          :class="{ active: !isRegister }"
          @click="switchMode(false)"
        >
          登录
        </button>
        <button
          class="modal-tab"
          :class="{ active: isRegister }"
          @click="switchMode(true)"
        >
          注册
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="modal-form">
        <input
          v-model="username"
          type="text"
          class="modal-input"
          placeholder="用户名"
          autocomplete="username"
        />
        <input
          v-model="password"
          type="password"
          class="modal-input"
          placeholder="密码"
          autocomplete="current-password"
        />
        <p v-if="error" class="modal-error">{{ error }}</p>
        <button type="submit" class="modal-submit" :disabled="!username || !password">
          {{ isRegister ? '注册' : '登录' }}
        </button>
      </form>

      <p class="modal-hint">
        测试账号：穿搭博主小李 / 123456
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth.js'

const emit = defineEmits(['close', 'success'])

const { login, register } = useAuth()

const isRegister = ref(false)
const username = ref('')
const password = ref('')
const error = ref('')

function switchMode(reg) {
  isRegister.value = reg
  error.value = ''
}

function handleSubmit() {
  error.value = ''
  const result = isRegister.value
    ? register(username.value, password.value)
    : login(username.value, password.value)

  if (!result.success) {
    error.value = result.error
    return
  }

  emit('success')
  emit('close')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-card {
  background: var(--bg-secondary);
  border-radius: 12px;
  padding: 24px;
  width: 100%;
  max-width: 340px;
  border: 1px solid var(--border-color);
}

.modal-tabs {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--divider);
}

.modal-tab {
  flex: 1;
  padding: 10px;
  font-size: var(--font-size-md);
  color: var(--text-muted);
  transition: color 0.2s;
  position: relative;
}
.modal-tab.active {
  color: var(--text-primary);
  font-weight: 600;
}
.modal-tab.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 2px;
  background: var(--accent);
  border-radius: 1px;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal-input {
  width: 100%;
  padding: 10px 12px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  color: var(--text-primary);
  font-size: var(--font-size-md);
  transition: border-color 0.15s;
}
.modal-input:focus {
  border-color: var(--accent);
}

.modal-error {
  color: #ff6b6b;
  font-size: var(--font-size-sm);
}

.modal-submit {
  width: 100%;
  padding: 10px;
  background: var(--accent);
  color: #fff;
  font-size: var(--font-size-md);
  font-weight: 600;
  border-radius: var(--border-radius);
  transition: background 0.15s;
  margin-top: 4px;
}
.modal-submit:hover:not(:disabled) {
  background: var(--accent-hover);
}
.modal-submit:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.modal-hint {
  margin-top: 14px;
  font-size: var(--font-size-xs);
  color: var(--text-muted);
  text-align: center;
}
</style>
