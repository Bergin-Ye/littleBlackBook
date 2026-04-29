import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import PostPage from '../views/PostPage.vue'
import PostDetail from '../views/PostDetail.vue'
import ProfilePage from '../views/ProfilePage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/post', name: 'post', component: PostPage, meta: { requiresAuth: true } },
  { path: '/post/:id', name: 'postDetail', component: PostDetail },
  { path: '/profile', name: 'profile', component: ProfilePage },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const stored = localStorage.getItem('xhsh_currentUser')
    const currentUser = stored ? JSON.parse(stored) : null
    if (!currentUser) {
      return next({ name: 'profile', query: { redirect: to.fullPath } })
    }
  }
  next()
})

export default router
