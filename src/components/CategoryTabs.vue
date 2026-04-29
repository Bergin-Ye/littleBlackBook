<template>
  <div class="tabs-container">
    <div class="tabs-scroll">
      <button
        v-for="cat in categories"
        :key="cat.key"
        class="tab"
        :class="{ active: cat.key === modelValue }"
        @click="$emit('update:modelValue', cat.key)"
      >
        {{ cat.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  categories: { type: Array, required: true },
  modelValue: { type: String, required: true },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.tabs-container {
  position: sticky;
  top: var(--topnav-height);
  z-index: 50;
  background: var(--bg-primary);
  border-bottom: 1px solid var(--divider);
}

.tabs-scroll {
  display: flex;
  overflow-x: auto;
  white-space: nowrap;
  padding: 0 var(--page-padding);
  height: var(--tabs-height);
  align-items: center;
  gap: 4px;
  -webkit-overflow-scrolling: touch;
}

.tabs-scroll::-webkit-scrollbar {
  display: none;
}
.tabs-scroll {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.tab {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  font-size: var(--font-size-sm);
  color: var(--text-muted);
  border-radius: 20px;
  transition: all 0.2s;
  white-space: nowrap;
  flex-shrink: 0;
}

.tab:hover {
  color: var(--text-secondary);
}

.tab.active {
  color: var(--text-primary);
  background: var(--bg-tertiary);
  font-weight: 600;
}
</style>
