import { readonly, ref } from 'vue'

import { fetchUsers } from '../api/mock.js'

const DEFAULT_ERROR_MESSAGE = 'Unable to load users. Please try again.'

export function useUsers(loader = fetchUsers) {
  const users = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  async function loadUsers() {
    isLoading.value = true
    error.value = null

    try {
      users.value = await loader()
    } catch (loadError) {
      users.value = []
      error.value = loadError instanceof Error
        ? loadError.message
        : DEFAULT_ERROR_MESSAGE
    } finally {
      isLoading.value = false
    }
  }

  return {
    users: readonly(users),
    isLoading: readonly(isLoading),
    error: readonly(error),
    loadUsers,
  }
}
