<template>
  <nav class="bottombar">
    <router-link
      v-for="tab in tabs"
      :key="tab.to"
      :to="tab.to"
      class="tab-item"
      active-class="tab-active"
    >
      <span class="tab-icon">{{ tab.icon }}</span>
      <span class="tab-label">{{ tab.label }}</span>
    </router-link>
  </nav>
</template>

<script setup>
const tabs = [
  { to: '/', icon: '🏠', label: '首页' },
  { to: '/post', icon: '＋', label: '发布' },
  { to: '/profile', icon: '👤', label: '我的' },
]
</script>

<style scoped>
.bottombar {
  position: fixed;
  bottom: 0;
  z-index: 100;
  width: 100%;
  max-width: var(--max-width);
  height: var(--bottombar-height);
  background: var(--tab-bg);
  border-top: 1px solid var(--divider);
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-bottom: env(safe-area-inset-bottom, 0);
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 12px;
  color: var(--tab-inactive);
  transition: color 0.2s;
  text-decoration: none;
}

.tab-item.tab-active {
  color: var(--tab-active);
}

.tab-icon {
  font-size: 22px;
  line-height: 1;
}

.tab-label {
  font-size: 10px;
  line-height: 1;
}
</style>
