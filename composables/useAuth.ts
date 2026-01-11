import type { User, FavoriteMovie } from '~/types/auth'
import { getErrorMessage } from '~/types/error'

interface LoginResponse {
  success: boolean
  user: User
}

export const useAuth = () => {
  const isLoggedIn = useState<boolean>('isLoggedIn', () => false)
  const error = useState<string | null>('authError', () => null)
  const user = useState<User | null>('user', () => null)

  const usernameRegex = /^[a-z0-9]{5,20}$/i
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/i

  const validateInput = (username: string, password: string, confirmPassword?: string): boolean => {
    error.value = null

    if (!username || !password) {
      error.value = 'All fields are required'
      return false
    }

    if (username == password) {
      error.value = 'User and Password must be different'
      return false
    }

    if (!usernameRegex.test(username)) {
      error.value = 'Username must be 5-20 alphanumeric characters'
      return false
    }

    if (!passwordRegex.test(password)) {
      error.value = 'Password must be at least 6 characters with letters and numbers'
      return false
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      error.value = 'Passwords do not match'
      return false
    }

    return true
  }

  const login = async (username: string, password: string): Promise<boolean> => {
    error.value = null

    if (!username || !password) {
      error.value = 'All fields are required'
      return false
    }

    if (username === 'user1234' && password === '1234') {
      let testFavorites = []
      if (import.meta.client) {
        const stored = localStorage.getItem('testUserFavorites')
        testFavorites = stored ? JSON.parse(stored) : []
      }

      isLoggedIn.value = true
      user.value = {
        id: '000000000000000000000000',
        username: 'user1234',
        favoriteMovies: testFavorites,
      }

      if (import.meta.client) {
        localStorage.setItem('isLoggedIn', 'true')
        localStorage.setItem('currentUser', JSON.stringify(user.value))
      }
      return true
    }

    try {
      const response = await $fetch<LoginResponse>('/api/auth/login', {
        method: 'POST',
        body: { username, password },
      })

      if (response.success) {
        isLoggedIn.value = true
        user.value = response.user

        if (import.meta.client) {
          localStorage.setItem('isLoggedIn', 'true')
          localStorage.setItem('currentUser', JSON.stringify(response.user))
        }
        return true
      }

      error.value = 'Login failed'
      return false
    }
    catch (e: unknown) {
      error.value = getErrorMessage(e, 'Invalid credentials')
      return false
    }
  }

  const register = async (username: string, password: string, confirmPassword: string): Promise<boolean> => {
    if (!validateInput(username, password, confirmPassword)) return false

    try {
      const response = await $fetch('/api/auth/register', {
        method: 'POST',
        body: { username, password },
      })

      if (response.success) {
        return await login(username, password)
      }

      error.value = 'Registration failed'
      return false
    }
    catch (e: unknown) {
      error.value = getErrorMessage(e, 'Registration failed')
      return false
    }
  }

  const addFavorite = async (movie: FavoriteMovie): Promise<boolean> => {
    if (!user.value) return false

    if (user.value.id === '000000000000000000000000') {
      const exists = user.value.favoriteMovies.some(fav => fav.imdbID === movie.imdbID)
      if (exists) {
        error.value = 'Movie already in favorites'
        return false
      }

      user.value.favoriteMovies.push(movie)

      if (import.meta.client) {
        localStorage.setItem('testUserFavorites', JSON.stringify(user.value.favoriteMovies))
        localStorage.setItem('currentUser', JSON.stringify(user.value))
      }
      return true
    }

    try {
      const response = await $fetch('/api/favorites', {
        method: 'POST',
        body: { userId: user.value.id, movie },
      })

      if (response.success) {
        user.value.favoriteMovies = response.favoriteMovies

        if (import.meta.client) {
          localStorage.setItem('currentUser', JSON.stringify(user.value))
        }
        return true
      }
      return false
    }
    catch (e: unknown) {
      error.value = getErrorMessage(e, 'Failed to add favorite')
      return false
    }
  }

  const removeFavorite = async (movieId: string): Promise<boolean> => {
    if (!user.value) return false

    if (user.value.id === '000000000000000000000000') {
      user.value.favoriteMovies = user.value.favoriteMovies.filter(fav => fav.imdbID !== movieId)

      if (import.meta.client) {
        localStorage.setItem('testUserFavorites', JSON.stringify(user.value.favoriteMovies))
        localStorage.setItem('currentUser', JSON.stringify(user.value))
      }
      return true
    }

    try {
      const response = await $fetch(`/api/favorites/${movieId}`, {
        method: 'DELETE',
        body: { userId: user.value.id },
      })

      if (response.success) {
        user.value.favoriteMovies = response.favoriteMovies

        if (import.meta.client) {
          localStorage.setItem('currentUser', JSON.stringify(user.value))
        }
        return true
      }
      return false
    }
    catch (e: unknown) {
      error.value = getErrorMessage(e, 'Failed to remove favorite')
      return false
    }
  }

  const logout = () => {
    isLoggedIn.value = false
    user.value = null
    if (import.meta.client) {
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('currentUser')
    }
  }

  const initAuth = () => {
    if (import.meta.client) {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true'
      const storedUser = localStorage.getItem('currentUser')

      if (loggedIn && storedUser) {
        isLoggedIn.value = true
        user.value = JSON.parse(storedUser)
      }
    }
  }

  return { isLoggedIn, user, error, login, register, logout, initAuth, addFavorite, removeFavorite }
}
