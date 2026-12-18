<template>
  <header class="ph">
    <button class="ph__btn" aria-label="返回" @click="$emit('back')">
      <Icon name="chevronLeft" :size="22" />
    </button>
    <div class="ph__title">
      <strong>{{ title }}</strong>
      <span v-if="subtitle">{{ subtitle }}</span>
    </div>
    <div class="ph__actions"><slot /></div>
  </header>
</template>

<script setup lang="ts">
import Icon from './Icon.vue';

defineProps<{ title: string; subtitle?: string }>();
defineEmits<{ (e: 'back'): void }>();
</script>

<style scoped>
.ph {
  flex: none;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: calc(env(safe-area-inset-top, 0px) + 8px) 8px 8px;
  background: var(--sf-bg);
  border-bottom: 1px solid var(--sf-line);
  color: var(--sf-text);
  z-index: 5;
}
.ph__btn {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: var(--sf-text);
  flex: none;
}
.ph__btn:active {
  background: var(--sf-line);
}
.ph__title {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}
.ph__title strong {
  font-size: 15px;
  font-weight: 650;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ph__title span {
  font-size: 10px;
  color: var(--sf-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ph__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
</style>
