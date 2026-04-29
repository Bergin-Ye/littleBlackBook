<template>
  <div class="profile-page">
    <!-- Logged out -->
    <template v-if="!isLoggedIn">
      <div class="login-section">
        <h2 class="welcome-text">欢迎来到小黑书</h2>
        <p class="welcome-sub">登录后即可发布内容、收藏笔记</p>
        <button class="show-login-btn" @click="showLogin = true">登录 / 注册</button>
      </div>
      <LoginModal v-if="showLogin" @close="showLogin = false" @success="showLogin = false" />
    </template>

    <!-- Logged in -->
    <template v-else>
      <div class="profile-header">
        <img
          :src="currentUser.avatar"
          :alt="currentUser.username"
          class="profile-avatar"
          @error="e => e.target.src = 'https://picsum.photos/id/1/100/100'"
        />
        <h3 class="profile-username">{{ currentUser.username }}</h3>
        <p class="profile-stats">{{ myPosts.length }} 篇笔记</p>
      </div>

      <button class="logout-btn" @click="handleLogout">退出登录</button>

      <div class="profile-divider"></div>

      <h3 class="section-title">我的笔记</h3>
      <WaterfallGrid :posts="myPosts" />
    </template>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import WaterfallGrid from '../components/WaterfallGrid.vue'
import LoginModal from '../components/LoginModal.vue'
import { useAuth } from '../composables/useAuth.js'
import { usePosts } from '../composables/usePosts.js'

const { currentUser, isLoggedIn, logout } = useAuth()
const { getPostsByAuthor } = usePosts()

const showLogin = ref(false)

const myPosts = computed(() => {
  if (!currentUser.value) return []
  return getPostsByAuthor(currentUser.value.id)
})

function handleLogout() {
  logout()
}
</script>

<style scoped>
.profile-page {
  padding-top: var(--topnav-height);
  padding-bottom: var(--bottombar-height);
  min-height: 100vh;
}

/* Logged out */
.login-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  text-align: center;
}

.welcome-text {
  font-size: var(--font-size-xl);
  color: var(--text-primary);
  font-weight: 600;
  margin-bottom: 8px;
}

.welcome-sub {
  font-size: var(--font-size-sm);
  color: var(--text-muted);
  margin-bottom: 24px;
}

.show-login-btn {
  padding: 10px 32px;
  background: var(--accent);
  color: #fff;
  font-size: var(--font-size-md);
  font-weight: 600;
  border-radius: var(--border-radius);
  transition: background 0.15s;
}
.show-login-btn:hover {
  background: var(--accent-hover);
}

/* Logged in */
.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px var(--page-padding);
}

.profile-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg-tertiary);
  border: 2px solid var(--border-color);
  margin-bottom: 12px;
}

.profile-username {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.profile-stats {
  font-size: var(--font-size-sm);
  color: var(--text-muted);
}

.logout-btn {
  display: block;
  margin: 0 auto;
  padding: 6px 20px;
  background: var(--bg-tertiary);
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  border-radius: var(--border-radius);
  transition: background 0.15s;
}
.logout-btn:hover {
  background: var(--bg-hover);
}

.profile-divider {
  height: 1px;
  background: var(--divider);
  margin: 16px var(--page-padding);
}

.section-title {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--text-primary);
  padding: 0 var(--page-padding);
  margin-bottom: 4px;
}
</style>
