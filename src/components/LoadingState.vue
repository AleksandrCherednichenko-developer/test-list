<template>
  <div class="loading-state" role="status" aria-live="polite" aria-busy="true">
    <span class="loading-state__indicator" aria-hidden="true"></span>
    <div class="loading-state__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  padding: 32px;
  color: #566076;
  text-align: center;
  background: #ffffff;
  border: 1px solid #dce2ed;
  border-radius: 16px;
  box-shadow: 0 16px 40px rgb(36 50 75 / 8%);
}

.loading-state__content {
  margin-top: 12px;
}

.loading-state__indicator {
  width: 32px;
  height: 32px;
  border: 3px solid #d7def5;
  border-top-color: #3157d5;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loading-state__indicator {
    animation: none;
  }
}
</style>
