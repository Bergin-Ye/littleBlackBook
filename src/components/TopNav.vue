<template>
  <header class="topnav">
    <span class="logo">小黑书</span>
    <span class="search-icon" title="搜索">🔍</span>
  </header>
</template>

<style scoped>
.topnav {
  position: fixed;
  top: 0;
  z-index: 100;
  width: 100%;
  max-width: var(--max-width);
  height: var(--topnav-height);
  background: var(--bg-primary);
  border-bottom: 1px solid var(--divider);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--page-padding);
}

.logo {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 1px;
}

.search-icon {
  font-size: 18px;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.15s;
}
.search-icon:hover {
  opacity: 1;
}
</style>
