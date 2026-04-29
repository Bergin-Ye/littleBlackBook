<template>
  <div class="home-page">
    <CategoryTabs
      :categories="categories"
      v-model="activeCategory"
    />
    <WaterfallGrid :posts="filteredPosts" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CategoryTabs from '../components/CategoryTabs.vue'
import WaterfallGrid from '../components/WaterfallGrid.vue'
import { usePosts } from '../composables/usePosts.js'
import { categories } from '../utils/seedData.js'

const activeCategory = ref('all')
const { getPostsByCategory } = usePosts()

const filteredPosts = computed(() => getPostsByCategory(activeCategory.value))
</script>

<style scoped>
.home-page {
  padding-top: calc(var(--topnav-height) + var(--tabs-height));
  padding-bottom: var(--bottombar-height);
  min-height: 100vh;
}
</style>
