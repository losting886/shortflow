<template>
  <SheetShell title="记一条笔记" :subtitle="item ? `${item.title.slice(0, 24)} · ${fmtTime(flow.currentTime)}` : ''" icon="todo" max-height="70vh" @close="ui.sheet = ''">
    <div class="note">
      <textarea
        v-model="text"
        class="note__input"
        rows="5"
        placeholder="这一刻你想到什么？会带上当前播放时间一起存下来。"
        maxlength="500"
      />
      <div class="note__row">
        <span class="note__count num">{{ text.length }}/500</span>
        <div class="note__quick">
          <button v-for="tag in tags" :key="tag" class="pill" @click="append(tag)">{{ tag }}</button>
        </div>
      </div>
    </div>
    <template #footer>
      <button class="btn-primary note__save" :disabled="!text.trim() || saving" @click="save">
        <Icon v-if="saving" name="loader" :size="14" class="spin" />
        <span v-else>保存笔记</span>
      </button>
    </template>
  </SheetShell>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SheetShell from './SheetShell.vue';
import Icon from './Icon.vue';
import { currentItem, flow, fmtTime, pushError, pushToast, ui } from '../lib/state';
import { rpc } from '../lib/bridge';

const item = currentItem;
const text = ref('');
const saving = ref(false);
const tags = ['有启发', '回头看', '代码片段', '选题'];

function append(tag: string): void {
  text.value = `${text.value}${text.value ? ' ' : ''}#${tag}`;
}

async function save(): Promise<void> {
  if (!text.value.trim()) return;
  saving.value = true;
  try {
    await rpc('feed.note.add', { text: text.value.trim() });
    pushToast('已保存', 'ok');
    text.value = '';
    ui.sheet = '';
  } catch (error) {
    pushError(error);
  } finally {
    saving.value = false;
  }
}

void item;
</script>

<style scoped>
.note {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.note__input {
  width: 100%;
  resize: none;
  padding: 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--sf-line);
  font-size: 12.5px;
  line-height: 1.6;
}
.note__input:focus {
  border-color: var(--sf-flow-1);
}
.note__row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.note__count {
  font-size: 9.5px;
  color: var(--sf-text-3);
  flex: none;
}
.note__quick {
  display: flex;
  gap: 5px;
  overflow-x: auto;
}
.note__quick .pill {
  height: 24px;
  font-size: 10px;
}
.note__save {
  width: 100%;
  height: 44px;
}
</style>
