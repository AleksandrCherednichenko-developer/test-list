<template>
  <ul v-if="users.length" class="user-list" aria-label="Users">
    <li v-for="user in users" :key="user.id">
      <UserCard :user="user" />
    </li>
  </ul>

  <EmptyState v-else>
    {{ emptyStateMessage }}
  </EmptyState>
</template>

<script setup>
import { computed } from 'vue'

import EmptyState from './EmptyState.vue'
import UserCard from './UserCard.vue'

const props = defineProps({
  users: {
    type: Array,
    required: true,
  },
  hasQuery: {
    type: Boolean,
    default: false,
  },
})

const emptyStateMessage = computed(() =>
  props.hasQuery
    ? 'No users match your search. Try a different query.'
    : 'No users are available.',
)
</script>

<style scoped>
.user-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.user-list li {
  min-width: 0;
}

@media (max-width: 700px) {
  .user-list {
    grid-template-columns: 1fr;
  }
}
</style>
