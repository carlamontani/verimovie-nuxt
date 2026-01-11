<template>
  <NuxtLink
    :to="`/movie/${movie.imdbID}`"
    class="group cursor-pointer"
  >
    <div class="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group-hover:scale-105 bg-white">
      <img
        :src="movie.Poster !== 'N/A' ? movie.Poster : noPosterImage"
        :alt="movie.Title"
        class="w-full h-auto object-cover"
        @error="handleImageError"
      >
      <div class="absolute inset-0 bg-violet-900 bg-opacity-0 group-hover:bg-opacity-80 transition-opacity duration-300 flex items-end p-4">
        <div class="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 class="font-bold text-lg">{{ movie.Title }}</h3>
          <p class="text-sm text-violet-200">{{ movie.Year }}</p>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import noPosterImage from '../assets/images/no-poster.jpg'

defineProps<{
  movie: {
    imdbID: string
    Title: string
    Year: string
    Poster: string
  }
}>()

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = noPosterImage
}
</script>
