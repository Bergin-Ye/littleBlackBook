<template>
  <div class="post-page">
    <PostForm />
  </div>
</template>

<script setup>
import PostForm from '../components/PostForm.vue'
</script>

<style scoped>
.post-page {
  padding-top: var(--topnav-height);
  padding-bottom: var(--bottombar-height);
  min-height: 100vh;
}
</style>
