<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar
      :is-logged-in="isLoggedIn"
      @show-login="showLoginModal = true"
      @logout="handleLogout"
    />

    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">
        Latest Movies
      </h1>

      <SearchBar
        v-model="searchQuery"
        placeholder="Search for movies..."
        @search="searchMovies"
      />

      <div
        v-if="loading"
        class="text-gray-900 text-center py-20"
      >
        <p class="text-2xl">
          Loading movies...
        </p>
      </div>

      <div
        v-else-if="error"
        class="text-red-600 text-center py-20"
      >
        <p class="text-xl">
          {{ error }}
        </p>
      </div>

      <div
        v-else
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
      >
        <MovieCard
          v-for="movie in movies"
          :key="movie.imdbID"
          :movie="movie"
        />
      </div>
    </div>

    <LoginModal
      v-if="showLoginModal"
      @close="handleCloseModal"
    />
  </div>
</template>

<script setup lang="ts">
import { getLatestMovies, searchMoviesByTitle } from '~/services/omdb.service'
import type { MovieSummary } from '~/types/movie'

const { isLoggedIn, logout, initAuth } = useAuth()

const searchQuery = ref('')
const movies = ref<MovieSummary[]>([])
const loading = ref(false)
const error = ref('')
const showLoginModal = ref(false)

const loadLatestMovies = async () => {
  loading.value = true
  error.value = ''

  try {
    movies.value = await getLatestMovies()
  }
  catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Failed to fetch movies'
    movies.value = []
  }
  finally {
    loading.value = false
  }
}

const searchMovies = async () => {
  if (!searchQuery.value.trim()) {
    await loadLatestMovies()
    return
  }

  loading.value = true
  error.value = ''

  try {
    movies.value = await searchMoviesByTitle(searchQuery.value)
  }
  catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'No movies found'
    movies.value = []
  }
  finally {
    loading.value = false
  }
}

const handleCloseModal = () => {
  showLoginModal.value = false
}

const handleLogout = () => {
  logout()
}

onMounted(() => {
  loadLatestMovies()
  initAuth()
})
</script>
