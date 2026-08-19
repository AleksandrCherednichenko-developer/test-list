<template>
  <div class="empty-state" role="status">
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  padding: 48px 24px;
  color: #566076;
  text-align: center;
  background: #ffffff;
  border: 1px dashed #b9c2d2;
  border-radius: 14px;
}
</style>
