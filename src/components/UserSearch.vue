<template>
  <form class="user-search" role="search" aria-label="Search users" @submit.prevent>
    <div class="user-search__control">
      <label for="user-search">Search users</label>
      <input
        id="user-search"
        :value="modelValue"
        name="user-search"
        type="search"
        placeholder="Name, email, role, or status"
        autocomplete="off"
        @input="emit('update:modelValue', $event.target.value)"
      />
    </div>

    <output class="user-search__count" for="user-search" aria-live="polite">
      {{ resultSummary }}
    </output>
  </form>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  resultCount: {
    type: Number,
    required: true,
  },
  totalCount: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

function formatUserCount(count) {
  return `${count} ${count === 1 ? 'user' : 'users'}`
}

const resultSummary = computed(() => {
  const total = formatUserCount(props.totalCount)

  return props.modelValue.trim()
    ? `${props.resultCount} of ${total}`
    : total
})
</script>

<style scoped>
.user-search {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 20px;
  margin-bottom: 20px;
  background: #ffffff;
  border: 1px solid #dce2ed;
  border-radius: 14px;
  box-shadow: 0 12px 32px rgb(36 50 75 / 6%);
}

.user-search__control {
  flex: 1;
  max-width: 560px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #283248;
  font-size: 0.875rem;
  font-weight: 700;
}

input {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  color: #172033;
  background: #ffffff;
  border: 1px solid #b9c2d2;
  border-radius: 8px;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

input::placeholder {
  color: #747f93;
}

input:hover {
  border-color: #8996aa;
}

input:focus {
  border-color: #3157d5;
  outline: none;
  box-shadow: 0 0 0 3px rgb(49 87 213 / 18%);
}

.user-search__count {
  flex-shrink: 0;
  padding-bottom: 11px;
  color: #566076;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 600px) {
  .user-search {
    align-items: stretch;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
  }

  .user-search__count {
    padding-bottom: 0;
  }
}
</style>
