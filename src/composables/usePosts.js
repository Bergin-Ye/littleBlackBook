import { useLocalStorage } from './useLocalStorage.js'
import { useAuth } from './useAuth.js'
import { generateId } from '../utils/helpers.js'

const posts = useLocalStorage('xhsh_posts', [])

export function usePosts() {
  const { currentUser } = useAuth()

  function getPostById(id) {
    return posts.value.find(p => p.id === id) || null
  }

  function getPostsByCategory(category) {
    const all = [...posts.value].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    )
    if (!category || category === 'all') return all
    return all.filter(p => p.category === category)
  }

  function getPostsByAuthor(authorId) {
    return [...posts.value]
      .filter(p => p.authorId === authorId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  function toggleLike(postId) {
    if (!currentUser.value) return { success: false, error: '请先登录' }
    const post = posts.value.find(p => p.id === postId)
    if (!post) return { success: false, error: '帖子不存在' }
    const userId = currentUser.value.id
    const idx = post.likedBy.indexOf(userId)
    if (idx === -1) {
      post.likedBy.push(userId)
    } else {
      post.likedBy.splice(idx, 1)
    }
    posts.value = [...posts.value]
    return { success: true }
  }

  function addComment(postId, content) {
    if (!currentUser.value) return { success: false, error: '请先登录' }
    if (!content.trim()) return { success: false, error: '评论不能为空' }
    const post = posts.value.find(p => p.id === postId)
    if (!post) return { success: false, error: '帖子不存在' }
    if (!post.comments) post.comments = []
    const comment = {
      id: generateId('c'),
      userId: currentUser.value.id,
      username: currentUser.value.username,
      content: content.trim(),
      createdAt: new Date().toISOString(),
    }
    post.comments.push(comment)
    posts.value = [...posts.value]
    return { success: true, comment }
  }

  function createPost({ title, content, imageUrl, category }) {
    if (!currentUser.value) return { success: false, error: '请先登录' }
    if (!title.trim()) return { success: false, error: '标题不能为空' }

    const newPost = {
      id: generateId('p'),
      title: title.trim(),
      content: content.trim(),
      imageUrl: imageUrl.trim() || `https://picsum.photos/id/${Math.floor(Math.random() * 200) + 1}/400/600`,
      authorId: currentUser.value.id,
      authorName: currentUser.value.username,
      authorAvatar: currentUser.value.avatar,
      category: category || 'fashion',
      likedBy: [],
      comments: [],
      createdAt: new Date().toISOString(),
    }

    posts.value = [newPost, ...posts.value]
    return { success: true, post: newPost }
  }

  return {
    posts,
    getPostById,
    getPostsByCategory,
    getPostsByAuthor,
    toggleLike,
    addComment,
    createPost,
  }
}
