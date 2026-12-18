<template>
  <div class="page">
    <PageHeader title="评论" :subtitle="item ? item.title.slice(0, 30) : ''" @back="backPage" />
    <div class="page__body">
      <CommentPanel v-if="item" :item="item" />
      <div v-else class="empty">
        <Icon name="comment" :size="22" />
        <span>当前没有视频</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import PageHeader from './PageHeader.vue';
import Icon from './Icon.vue';
import CommentPanel from './CommentPanel.vue';
import type { FeedItem } from '../../lib/types';
import { backPage, currentItem } from '../lib/state';

const props = defineProps<{ route?: { item?: FeedItem } }>();
const item = computed<FeedItem | null>(() => props.route?.item || currentItem.value || null);
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
}
.page__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 60px 20px;
  color: var(--sf-text-3);
  font-size: 11px;
}
</style>
