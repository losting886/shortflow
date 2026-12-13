<template>
  <teleport to="body">
    <div class="sheet-root">
      <div class="sheet__scrim" @click="close" />
      <section
        class="sheet glass"
        :class="{ 'sheet--full': full, 'sheet--dragging': dragging }"
        :style="{ transform: `translateY(${offset}px)`, maxHeight }"
        role="dialog"
        aria-modal="true"
      >
        <div class="sheet__grab" @pointerdown.prevent="startDrag">
          <i />
        </div>
        <header class="sheet__head">
          <div class="sheet__title">
            <span v-if="icon" class="sheet__icon"><Icon :name="icon" :size="16" /></span>
            <div class="sheet__title-text">
              <strong>{{ title }}</strong>
              <span v-if="subtitle">{{ subtitle }}</span>
            </div>
          </div>
          <div class="sheet__actions">
            <slot name="actions" />
            <button class="icon-btn" @click="close"><Icon name="close" :size="18" /></button>
          </div>
        </header>
        <div class="sheet__body hide-scroll">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="sheet__foot">
          <slot name="footer" />
        </footer>
      </section>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Icon from './Icon.vue';

withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    icon?: string;
    full?: boolean;
    maxHeight?: string;
  }>(),
  { subtitle: '', icon: '', full: false, maxHeight: '86vh' }
);

const emit = defineEmits<{ (e: 'close'): void }>();

const offset = ref(0);
const dragging = ref(false);

function close(): void {
  emit('close');
}

let startY = 0;
let active = false;

function startDrag(event: PointerEvent): void {
  active = true;
  dragging.value = true;
  startY = event.clientY;
  const move = (e: PointerEvent) => {
    if (!active) return;
    offset.value = Math.max(0, e.clientY - startY);
  };
  const up = () => {
    active = false;
    dragging.value = false;
    if (offset.value > 96) {
      close();
      offset.value = 0;
    } else {
      offset.value = 0;
    }
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
}
</script>

<style scoped>
.sheet-root {
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 80;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.sheet__scrim {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background: rgba(3, 4, 8, 0.52);
  animation: scrim 240ms var(--sf-ease) both;
}
@keyframes scrim {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.sheet {
  position: relative;
  width: 100%;
  max-width: 560px;
  border-radius: calc(var(--sf-r-xl) * var(--sf-rs)) calc(var(--sf-r-xl) * var(--sf-rs)) 0 0;
  background: var(--sf-glass-strong);
  border: 1px solid var(--sf-line);
  border-bottom: none;
  box-shadow: 0 -30px 80px -30px rgba(0, 0, 0, 0.9);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: sheetIn 320ms var(--sf-ease) both;
  transition: transform 240ms var(--sf-ease);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.sheet--dragging {
  transition: none;
}
.sheet--full {
  height: 92vh;
}
@keyframes sheetIn {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}
.sheet__grab {
  padding: 8px 0 2px;
  display: grid;
  place-items: center;
  cursor: grab;
}
.sheet__grab i {
  width: 36px;
  height: 4px;
  border-radius: 999px;
  background: var(--sf-line-2);
}
.sheet__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 8px 10px 16px;
}
.sheet__title {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.sheet__icon {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  flex: none;
}
.sheet__title-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.sheet__title-text strong {
  font-size: 14px;
  font-weight: 650;
}
.sheet__title-text span {
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.sheet__actions {
  display: flex;
  align-items: center;
  gap: 2px;
}
.sheet__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 16px 18px;
}
.sheet__foot {
  flex: none;
  padding: 10px 16px 12px;
  border-top: 1px solid var(--sf-line);
  background: linear-gradient(to top, rgba(0, 0, 0, 0.18), transparent);
}
</style>
