<template>
  <main class="app-shell">
    <h1 id="users-heading" class="page-title">Users</h1>

    <section class="user-directory" aria-labelledby="users-heading">
      <LoadingState v-if="isLoading">
        Loading users…
      </LoadingState>

      <div
        v-else-if="error"
        class="error-state"
        role="alert"
      >
        <h2>Couldn’t load users</h2>
        <p>{{ error }}</p>
        <button type="button" class="retry-button" @click="loadUsers">
          Try again
        </button>
      </div>

      <template v-else>
        <UserSearch
          v-model="query"
          :result-count="filteredUsers.length"
          :total-count="users.length"
        />
        <UserList :users="filteredUsers" :has-query="hasSearchQuery" />
      </template>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'

import LoadingState from './components/LoadingState.vue'
import UserList from './components/UserList.vue'
import UserSearch from './components/UserSearch.vue'
import { useUsers } from './composables/useUsers.js'
import { filterUsers } from './domain/filterUsers.js'

const query = ref('')
const { users, isLoading, error, loadUsers } = useUsers()

const filteredUsers = computed(() => filterUsers(users.value, query.value))
const hasSearchQuery = computed(() => query.value.trim().length > 0)

onMounted(loadUsers)
</script>

<style scoped>
.app-shell {
  width: min(100% - 32px, 960px);
  margin: 0 auto;
  padding: 64px 0;
}

.page-title {
  margin: 0 0 32px;
  color: #172033;
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.1;
}

.user-directory {
  min-height: 240px;
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  padding: 32px;
  color: #752020;
  text-align: center;
  background: #fff7f7;
  border: 1px solid #f0caca;
  border-radius: 16px;
  box-shadow: 0 16px 40px rgb(36 50 75 / 8%);
}

.error-state p {
  margin: 12px 0 0;
}

.error-state h2 {
  margin: 0;
  color: #8f2525;
  font-size: 1.125rem;
}

.retry-button {
  min-height: 44px;
  margin-top: 24px;
  padding: 10px 20px;
  color: #ffffff;
  font-weight: 700;
  cursor: pointer;
  background: #3157d5;
  border: 0;
  border-radius: 8px;
}

.retry-button:hover {
  background: #2447bb;
}

.retry-button:focus-visible {
  outline: 3px solid #9fb2f4;
  outline-offset: 3px;
}

@media (max-width: 600px) {
  .app-shell {
    width: min(100% - 24px, 960px);
    padding: 36px 0;
  }

  .page-title {
    margin-bottom: 24px;
  }
}
</style>
