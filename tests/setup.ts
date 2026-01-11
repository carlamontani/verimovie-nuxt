import { vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'

interface LocalStorageMock {
  getItem: ReturnType<typeof vi.fn>
  setItem: ReturnType<typeof vi.fn>
  removeItem: ReturnType<typeof vi.fn>
  clear: ReturnType<typeof vi.fn>
  store: Record<string, string>
}

const localStorageMock: LocalStorageMock = {
  getItem: vi.fn((key: string) => {
    return localStorageMock.store[key] || null
  }),
  setItem: vi.fn((key: string, value: string) => {
    localStorageMock.store[key] = value
  }),
  removeItem: vi.fn((key: string) => {
    localStorageMock.store[key] = ''
  }),
  clear: vi.fn(() => {
    localStorageMock.store = {}
  }),
  store: {} as Record<string, string>,
}

global.localStorage = localStorageMock as unknown as Storage

global.process = {
  ...global.process,
  client: true,
} as NodeJS.Process

global.$fetch = vi.fn()

vi.mock('#app', () => ({
  useState: <T>(key: string, init: () => T): Ref<T> => ref(init()),
  useRuntimeConfig: () => ({
    public: {
      omdbApiKey: 'test-api-key',
    },
  }),
}))
