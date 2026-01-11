<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    data-testid="login-modal"
    @click.self="close"
  >
    <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-2xl">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">
        {{ isRegistering ? 'Create account' : 'Login' }}
      </h2>

      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2 font-medium">
            Username
          </label>
          <input
            v-model="username"
            type="text"
            required
            class="w-full px-4 py-2 bg-gray-50 text-gray-900 rounded border border-gray-300 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
            :placeholder="isRegistering ? '5-20 characters, letters/numbers only' : 'username'"
            data-testid="username-input"
          >
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2 font-medium">
            Password
          </label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-2 bg-gray-50 text-gray-900 rounded border border-gray-300 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
            :placeholder="isRegistering ? 'Min 6 chars, letters + numbers' : '••••••••'"
            data-testid="password-input"
          >
        </div>

        <div
          v-if="isRegistering"
          class="mb-4"
        >
          <label class="block text-gray-700 mb-2 font-medium">
            Confirm Password
          </label>
          <input
            v-model="confirmPassword"
            type="password"
            required
            class="w-full px-4 py-2 bg-gray-50 text-gray-900 rounded border border-gray-300 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
            placeholder="Confirm your password"
          >
        </div>

        <p
          v-if="authError"
          class="text-red-500 text-sm mb-3 bg-red-50 p-1 rounded"
        >
          {{ authError }}
        </p>

        <p
          v-if="!authError && !loading"
          class="mb-3 p-1"
        >
          <br>
        </p>

        <p
          v-if="loading"
          class="text-gray-600 text-sm mb-3 p-1"
        >
          {{ isRegistering ? 'Creating account...' : 'Logging in...' }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 bg-violet-600 text-white rounded font-semibold hover:bg-violet-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          data-testid="submit-login"
        >
          {{ isRegistering ? 'Create account' : 'Login' }}
        </button>

        <button
          type="button"
          :disabled="loading"
          class="w-full mt-3 py-3 bg-gray-200 text-gray-700 rounded font-semibold hover:bg-gray-300 transition disabled:opacity-50"
          data-testid="close-login"
          @click="close"
        >
          Cancel
        </button>
      </form>

      <button
        type="button"
        class="w-full mt-4 text-sm text-violet-600 hover:underline"
        :disabled="loading"
        @click="toggleMode"
      >
        {{ isRegistering
          ? 'Already have an account? Login'
          : 'Create a new account'
        }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const { login, register, error: authError } = useAuth()

const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const isRegistering = ref(false)

const emit = defineEmits<{
  close: []
}>()

const close = () => {
  emit('close')
}

const toggleMode = () => {
  isRegistering.value = !isRegistering.value
  username.value = ''
  password.value = ''
  confirmPassword.value = ''
  authError.value = null
}

const handleSubmit = async () => {
  loading.value = true

  try {
    let success = false

    if (isRegistering.value) {
      success = await register(username.value, password.value, confirmPassword.value)
    }
    else {
      success = await login(username.value, password.value)
    }

    if (success) {
      close()
    }
  }
  finally {
    loading.value = false
  }
}
</script>
