<template>
  <div class="min-h-screen bg-gray-50">
    <div class="bg-white border-b border-gray-200 shadow-sm">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <NuxtLink
            to="/"
            class="text-violet-600 text-2xl font-bold hover:text-violet-700"
          >
            VERIFLIX
          </NuxtLink>
          <NuxtLink
            to="/"
            class="text-gray-700 hover:text-violet-600 transition flex items-center gap-2"
          >
            ← Back to Movies
          </NuxtLink>
        </div>
      </div>
    </div>

    <div
      v-if="loading"
      class="text-gray-900 text-center py-20"
    >
      <p class="text-2xl">
        Loading movie details...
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
      v-else-if="movie"
      class="container mx-auto px-4 py-12"
    >
      <div class="grid md:grid-cols-3 gap-8">
        <div>
          <img
            :src="movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.jpg'"
            :alt="movie.Title"
            class="w-full rounded-lg shadow-2xl"
          >
          <button
            v-if="isLoggedIn"
            :disabled="savingFavorite"
            class="w-full mt-4 py-3 rounded-lg font-semibold transition disabled:opacity-50"
            :class="isFavorite ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-violet-600 text-white hover:bg-violet-700'"
            @click="toggleFavorite"
          >
            {{ savingFavorite ? 'Saving...' : (isFavorite ? 'Requirements Favorites' : '❤️ Add to Favorites') }}
          </button>

          <p
            v-else
            class="text-center text-gray-500 text-sm mt-4"
          >
            <NuxtLink
              to="/"
              class="text-violet-600 hover:underline"
            >Login</NuxtLink> to add favorites
          </p>
        </div>

        <div class="md:col-span-2 text-gray-900">
          <h1 class="text-5xl font-bold mb-4">
            {{ movie.Title }}
          </h1>
          <div class="flex gap-4 mb-6 text-gray-600">
            <span>{{ movie.Year }}</span>
            <span>•</span>
            <span>{{ movie.Runtime }}</span>
            <span>•</span>
            <span>{{ movie.Rated }}</span>
          </div>

          <div class="mb-6">
            <span class="bg-violet-600 text-white px-3 py-1 rounded font-bold">
              ⭐ {{ movie.imdbRating }}/10
            </span>
          </div>

          <p class="text-lg mb-8 leading-relaxed text-gray-700">
            {{ movie.Plot }}
          </p>

          <div class="space-y-4 bg-white p-6 rounded-lg shadow-sm">
            <div>
              <span class="text-gray-600 font-medium">Director:</span>
              <span class="ml-2 text-gray-900">{{ movie.Director }}</span>
            </div>
            <div>
              <span class="text-gray-600 font-medium">Cast:</span>
              <span class="ml-2 text-gray-900">{{ movie.Actors }}</span>
            </div>
            <div>
              <span class="text-gray-600 font-medium">Genre:</span>
              <span class="ml-2 text-gray-900">{{ movie.Genre }}</span>
            </div>
            <div v-if="movie.Awards !== 'N/A'">
              <span class="text-gray-600 font-medium">Awards:</span>
              <span class="ml-2 text-gray-900">🏆 {{ movie.Awards }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getMovieById } from '~/services/omdb.service'
import type { MovieDetail, FavoriteMovie } from '~/types/movie'
import { useAuth } from '~/composables/useAuth'

interface RemoveFavoriteResponse {
  success: boolean
  favoriteMovies: FavoriteMovie[]
  message?: string
}

const { isLoggedIn, user, initAuth } = useAuth()

const route = useRoute()
const movie = ref<MovieDetail | null>(null)
const loading = ref(true)
const error = ref('')
const savingFavorite = ref(false)

const isFavorite = computed(() => {
  if (!user.value || !movie.value) return false
  return user.value.favoriteMovies?.some((fav: FavoriteMovie) => fav.imdbID === movie.value!.imdbID)
})

const fetchMovieDetails = async () => {
  try {
    movie.value = await getMovieById(route.params.id as string)
  }
  catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Failed to fetch movie details'
    error.value = message
  }
  finally {
    loading.value = false
  }
}

const toggleFavorite = async () => {
  if (!user.value || !movie.value) return

  savingFavorite.value = true

  try {
    if (isFavorite.value) {
      const response = await $fetch<RemoveFavoriteResponse>(`/api/favorites/${movie.value.imdbID}`, {
        method: 'DELETE',
        body: { userId: user.value!.id },
      })

      if (response.success) {
        user.value!.favoriteMovies = response.favoriteMovies

        if (import.meta.client) {
          localStorage.setItem('currentUser', JSON.stringify(user.value))
        }
      }
    }
    else {
      const response = await $fetch<RemoveFavoriteResponse>('/api/favorites', {
        method: 'POST',
        body: {
          userId: user.value.id,
          movie: {
            imdbID: movie.value.imdbID,
            title: movie.value.Title,
            year: movie.value.Year,
            poster: movie.value.Poster,
          },
        },
      })

      if (response.success) {
        user.value.favoriteMovies = response.favoriteMovies

        if (import.meta.client) {
          localStorage.setItem('currentUser', JSON.stringify(user.value))
        }
      }
    }
  }
  catch (e: unknown) {
    const errorMessage = e && typeof e === 'object' && 'data' in e
      ? (e as { data?: { message?: string } }).data?.message
      : 'Failed to update favorites'
  }
  finally {
    savingFavorite.value = false
  }
}

onMounted(() => {
  initAuth()
  fetchMovieDetails()
})
</script>
