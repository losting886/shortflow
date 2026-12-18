<template>
  <span class="cc">
    <template v-for="(seg, i) in segments" :key="i">
      <img v-if="seg.type === 'emote'" class="cc__emote" :src="seg.url" :alt="seg.text" loading="lazy" @error="hideImg" />
      <a v-else-if="seg.type === 'jump'" class="cc__jump" href="javascript:void(0)" @click.prevent="openJump(seg.url)">{{ seg.text }}</a>
      <template v-else>{{ seg.text }}</template>
    </template>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { CommentEmote } from '../../lib/types';

const props = defineProps<{
  content: string;
  jumpUrl?: Record<string, string>;
  emotes?: Record<string, CommentEmote>;
}>();

interface Seg {
  type: 'text' | 'jump' | 'emote';
  text: string;
  url?: string;
}

const segments = computed<Seg[]>(() => {
  const text = props.content || '';
  const jumps = props.jumpUrl || {};
  const emotes = props.emotes || {};
  const tokens: Array<{ key: string; type: 'jump' | 'emote'; url: string }> = [];
  for (const [key, url] of Object.entries(jumps)) {
    if (key) tokens.push({ key, type: 'jump', url });
  }
  for (const [key, emote] of Object.entries(emotes)) {
    if (key && emote.url) tokens.push({ key, type: 'emote', url: emote.url });
  }
  // 长词优先，避免短词抢先匹配
  tokens.sort((a, b) => b.key.length - a.key.length);
  const out: Seg[] = [];
  let rest = text;
  let guard = 0;
  while (rest && guard < 400) {
    guard += 1;
    let bestIndex = -1;
    let bestToken: { key: string; type: 'jump' | 'emote'; url: string } | null = null;
    for (const token of tokens) {
      const index = rest.indexOf(token.key);
      if (index < 0) continue;
      if (bestIndex < 0 || index < bestIndex || (index === bestIndex && token.key.length > (bestToken?.key.length || 0))) {
        bestIndex = index;
        bestToken = token;
      }
    }
    if (!bestToken || bestIndex < 0) {
      out.push({ type: 'text', text: rest });
      break;
    }
    if (bestIndex > 0) out.push({ type: 'text', text: rest.slice(0, bestIndex) });
    out.push({ type: bestToken.type, text: bestToken.key, url: bestToken.url });
    rest = rest.slice(bestIndex + bestToken.key.length);
  }
  return out;
});

function openJump(url?: string): void {
  if (!url) return;
  void window.aicode.ui.openUrl(url).catch(() => undefined);
}

function hideImg(event: Event): void {
  (event.target as HTMLElement).style.display = 'none';
}
</script>

<style scoped>
.cc {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.6;
}
.cc__jump {
  color: var(--sf-link);
  text-decoration: none;
}
.cc__emote {
  display: inline-block;
  width: 20px;
  height: 20px;
  vertical-align: -4px;
  margin: 0 1px;
  object-fit: contain;
}
</style>
