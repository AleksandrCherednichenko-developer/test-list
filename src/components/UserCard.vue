<template>
  <article class="user-card" :aria-labelledby="nameId">
    <header class="user-card__header">
      <h2 :id="nameId">{{ user.name }}</h2>
      <address>
        <a :href="`mailto:${user.email}`">{{ user.email }}</a>
      </address>
    </header>

    <dl class="user-card__meta">
      <div>
        <dt>Role</dt>
        <dd class="badge">{{ user.role }}</dd>
      </div>
      <div>
        <dt>Status</dt>
        <dd class="status" :class="`status--${user.status}`">
          {{ user.status }}
        </dd>
      </div>
    </dl>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
})

const nameId = computed(() => `user-${props.user.id}-name`)
</script>

<style scoped>
.user-card {
  height: 100%;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #dce2ed;
  border-radius: 14px;
  box-shadow: 0 12px 32px rgb(36 50 75 / 6%);
  transition: border-color 150ms ease, transform 150ms ease;
}

.user-card:hover {
  border-color: #b8c3d7;
  transform: translateY(-2px);
}

.user-card__header h2 {
  margin: 0;
  color: #172033;
  font-size: 1.0625rem;
  line-height: 1.4;
}

address {
  margin-top: 4px;
  overflow-wrap: anywhere;
  font-size: 0.875rem;
  font-style: normal;
}

a {
  color: #3855a5;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

a:hover {
  color: #203c8d;
}

a:focus-visible {
  border-radius: 2px;
  outline: 3px solid #9fb2f4;
  outline-offset: 3px;
}

.user-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 18px;
  margin: 18px 0 0;
  border-top: 1px solid #e7ebf2;
}

.user-card__meta div {
  display: flex;
  align-items: center;
  gap: 7px;
}

dt {
  color: #687286;
  font-size: 0.75rem;
  font-weight: 600;
}

dd {
  margin: 0;
}

.badge,
.status {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 3px 9px;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
  text-transform: capitalize;
  border-radius: 999px;
}

.badge {
  color: #28499f;
  background: #eaf0ff;
}

.status {
  color: #556075;
  background: #edf0f4;
}

.status--active {
  color: #17613a;
  background: #e6f6ed;
}

.status--inactive {
  color: #8a3030;
  background: #fdecec;
}
</style>
