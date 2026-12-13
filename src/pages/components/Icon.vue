<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="def?.fill ? 'currentColor' : 'none'"
    :stroke="def?.fill ? 'none' : 'currentColor'"
    :stroke-width="stroke"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="sf-icon"
  >
    <path v-for="(d, i) in def?.paths || []" :key="i" :d="d" />
    <circle
      v-for="(dot, i) in def?.dots || []"
      :key="`d${i}`"
      :cx="dot[0]"
      :cy="dot[1]"
      :r="def?.fill ? 1.4 : 1.15"
      :fill="def?.fill ? 'none' : 'currentColor'"
      stroke="none"
    />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ICONS } from '../lib/icons';

const props = withDefaults(defineProps<{ name: string; size?: number; stroke?: number }>(), {
  size: 20,
  stroke: 1.75
});

const def = computed(() => ICONS[props.name] || null);
</script>

<style scoped>
.sf-icon {
  display: block;
  flex: none;
  transition: transform var(--sf-t-fast) var(--sf-ease);
}
</style>
