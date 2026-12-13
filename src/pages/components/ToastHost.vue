<template>
  <teleport to="body">
    <div class="toasts">
      <transition-group name="toast">
        <div v-for="toast in toasts" :key="toast.id" class="toast glass" :class="`toast--${toast.kind}`">
          <span class="toast__icon">
            <Icon :name="iconOf(toast.kind)" :size="13" />
          </span>
          <div class="toast__body">
            <strong>{{ toast.text }}</strong>
            <span v-if="toast.hint">{{ toast.hint }}</span>
          </div>
        </div>
      </transition-group>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import Icon from './Icon.vue';
import { toasts } from '../lib/state';

function iconOf(kind: string): string {
  if (kind === 'ok') return 'check';
  if (kind === 'error') return 'alert';
  return 'info';
}
</script>

<style scoped>
.toasts {
  position: fixed;
  left: 0;
  right: 0;
  top: calc(env(safe-area-inset-top, 0px) + 58px);
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  pointer-events: none;
  padding: 0 16px;
}
.toast {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 420px;
  padding: 9px 12px;
  border-radius: 999px;
  background: var(--sf-glass-strong);
  box-shadow: 0 12px 30px -14px rgba(0, 0, 0, 0.8);
  pointer-events: auto;
}
.toast__icon {
  width: 20px;
  height: 20px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex: none;
  background: rgba(255, 255, 255, 0.1);
  color: var(--sf-text);
  margin-top: 1px;
}
.toast--ok .toast__icon {
  background: rgba(52, 211, 153, 0.18);
  color: #6ee7b7;
}
.toast--error .toast__icon {
  background: rgba(248, 113, 113, 0.18);
  color: #fca5a5;
}
.toast__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.toast__body strong {
  font-size: 11.5px;
  font-weight: 550;
  line-height: 1.4;
}
.toast__body span {
  font-size: 10px;
  color: var(--sf-text-3);
  line-height: 1.4;
}
.toast-enter-active {
  transition: all 240ms var(--sf-spring);
}
.toast-leave-active {
  transition: all 180ms var(--sf-ease);
  position: absolute;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(-10px) scale(0.94);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.96);
}
</style>
