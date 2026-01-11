<script setup lang="ts">
defineProps<{
  isLoggedIn: boolean
}>()

const emit = defineEmits<{
  'show-login': []
  'logout': []
}>()
</script>

<template>
  <nav class="bg-white border-b border-gray-200 shadow-sm">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <NuxtLink
          to="/"
          class="logo text-violet-600 text-2xl font-bold hover:text-violet-700"
        >
          VERIFLIX
        </NuxtLink>

        <div class="flex items-center gap-4">
          <NuxtLink
            v-if="isLoggedIn"
            to="/favorites"
            class="text-gray-700 hover:text-violet-600 transition font-medium"
          >
            ❤️ Favorites
          </NuxtLink>

          <button
            v-if="!isLoggedIn"
            class="px-6 py-2 bg-violet-600 text-white rounded hover:bg-violet-700 transition"
            data-testid="login-button"
            @click="emit('show-login')"
          >
            Login
          </button>

          <button
            v-else
            class="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
            @click="emit('logout')"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.logo {
  animation: fadeInScale 0.8s ease-out;
  display: inline-block;
  transition: transform 0.3s ease;
}

.logo:hover {
  transform: scale(1.05);
}

@keyframes fadeInScale {
  0% {
    opacity: 0;
    transform: scale(0.9) translateY(-10px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.favorites-link {
  position: relative;
}

.favorites-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: #7c3aed;
  transition: width 0.3s ease;
}

.favorites-link:hover::after {
  width: 100%;
}
</style>
