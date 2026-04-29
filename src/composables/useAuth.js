import { reactive, computed } from 'vue'
import { useLocalStorage } from './useLocalStorage.js'
import { generateId, getDefaultAvatar } from '../utils/helpers.js'

const users = useLocalStorage('xhsh_users', [])
const currentUser = useLocalStorage('xhsh_currentUser', null)

export function useAuth() {
  const isLoggedIn = computed(() => currentUser.value !== null)

  function login(username, password) {
    const user = users.value.find(
      u => u.username === username && u.password === password
    )
    if (!user) return { success: false, error: '用户名或密码错误' }
    const { password: _, ...safeUser } = user
    currentUser.value = safeUser
    return { success: true }
  }

  function register(username, password) {
    if (users.value.some(u => u.username === username)) {
      return { success: false, error: '用户名已存在' }
    }
    const newUser = {
      id: generateId('u'),
      username,
      password,
      avatar: getDefaultAvatar(username),
      createdAt: new Date().toISOString(),
    }
    users.value.push(newUser)
    users.value = [...users.value]
    const { password: _, ...safeUser } = newUser
    currentUser.value = safeUser
    return { success: true }
  }

  function logout() {
    currentUser.value = null
  }

  return { users, currentUser, isLoggedIn, login, register, logout }
}
