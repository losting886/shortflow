<template>
  <article class="ci" :class="{ 'ci--compact': compact }">
    <div class="ci__avatar">
      <img v-if="comment.avatar" :src="comment.avatar" alt="" loading="lazy" @error="hideImg" />
      <span v-else>{{ (comment.user || '?').slice(0, 1) }}</span>
    </div>
    <div class="ci__main">
      <div class="ci__name">
        <strong>{{ comment.user }}</strong>
        <span v-if="comment.level" class="lv" :class="lvClass">LV{{ comment.level }}</span>
        <span v-if="comment.isOwner" class="up">UP</span>
        <span v-if="comment.vip" class="vip">大会员</span>
        <span v-if="comment.pinned" class="pinned"><Icon name="pin" :size="9" />置顶</span>
      </div>

      <div class="ci__content">
        <CommentContent :content="comment.content" :jump-url="comment.jumpUrl" :emotes="comment.emotes" />
      </div>

      <div v-if="comment.pictures && comment.pictures.length" class="ci__pics">
        <img
          v-for="(pic, i) in comment.pictures"
          :key="i"
          :src="pic"
          alt=""
          loading="lazy"
          @error="hideImg"
          @click="openPic(pic)"
        />
      </div>

      <div v-if="comment.isUp" class="ci__uplike"><Icon name="thumbUp" :size="11" /><span>UP主觉得很赞</span></div>

      <div class="ci__foot">
        <button v-if="comment.location" class="ci__meta" @click="noop">{{ comment.location }}</button>
        <span class="ci__meta num">{{ timeText }}</span>
        <button class="ci__reply" @click="$emit('reply', comment)">回复</button>
        <span class="grow" />
        <button class="ci__act" :class="{ 'is-on': comment.liked }" @click="$emit('like', comment)">
          <Icon :name="'thumbUp'" :size="14" />
          <span class="num">{{ fmtCount(comment.likes) }}</span>
        </button>
        <button class="ci__act" @click="$emit('dislike', comment)">
          <Icon name="thumbDown" :size="14" />
        </button>
        <div class="ci__more-wrap">
          <button class="ci__act" @click="menuOpen = !menuOpen"><Icon name="moreVertical" :size="14" /></button>
          <div v-if="menuOpen" class="ci__menu" @click.stop>
            <button @click="replyFromMenu"><Icon name="reply" :size="12" /> 回复</button>
            <button @click="copyText"><Icon name="copy" :size="12" /> 复制</button>
          </div>
        </div>
      </div>

      <div
        v-if="showReplies && comment.replyPreview && comment.replyPreview.length"
        class="ci__replies"
        @click="$emit('open-replies', comment)"
      >
        <div v-for="row in comment.replyPreview" :key="row.id" class="rp">
          <span class="rp__name">{{ row.user }}<span v-if="row.isOwner" class="up up--mini">UP</span></span>
          <span class="rp__colon">：</span>
          <CommentContent class="rp__text" :content="row.content" :jump-url="row.jumpUrl" :emotes="row.emotes" />
          <span class="rp__like num"><Icon name="thumbUp" :size="10" />{{ fmtCount(row.likes) }}</span>
        </div>
        <div class="ci__replies-foot">
          <span>{{ replyFooter }}</span>
          <Icon name="chevronRight" :size="12" />
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import Icon from './Icon.vue';
import CommentContent from './CommentContent.vue';
import type { CommentItem as CommentRow } from '../../lib/types';
import { fmtCount, timeAgo } from '../lib/bridge';
import { pushToast } from '../lib/state';

const props = withDefaults(defineProps<{ comment: CommentRow; showReplies?: boolean; compact?: boolean }>(), {
  showReplies: true,
  compact: false
});
const emit = defineEmits<{
  (e: 'like', comment: CommentRow): void;
  (e: 'dislike', comment: CommentRow): void;
  (e: 'reply', comment: CommentRow): void;
  (e: 'open-replies', comment: CommentRow): void;
}>();

const menuOpen = ref(false);

const lvClass = computed(() => {
  const level = props.comment.level || 0;
  if (level >= 6) return 'lv--6';
  if (level >= 4) return 'lv--4';
  return 'lv--low';
});

const timeText = computed(() => props.comment.timeDesc || timeAgo(props.comment.time));

const replyFooter = computed(() => {
  const c = props.comment;
  const preview = c.replyPreview || [];
  const total = c.replies || preview.length;
  const hasOwner = preview.some((row) => row.isOwner);
  if (hasOwner) return `UP主等人 共${fmtCount(total)}条回复`;
  return `共${fmtCount(total)}条回复`;
});

function hideImg(event: Event): void {
  (event.target as HTMLElement).style.display = 'none';
}
function noop(): void {}
function openPic(url: string): void {
  void window.aicode.ui.openUrl(url).catch(() => undefined);
}
function replyFromMenu(): void {
  menuOpen.value = false;
  emit('reply', props.comment);
}
async function copyText(): Promise<void> {
  menuOpen.value = false;
  try {
    await window.aicode.clipboard.write(props.comment.content);
    pushToast('评论已复制', 'ok');
  } catch {
    pushToast('复制失败', 'error');
  }
}
</script>

<style scoped>
.ci {
  display: flex;
  gap: 10px;
  padding: 12px 0;
  color: var(--sf-text);
}
.ci__avatar {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--sf-raise-3);
  color: var(--sf-text-2);
  display: grid;
  place-items: center;
  font-size: 13px;
  font-weight: 600;
  flex: none;
  border: 1px solid var(--sf-line);
}
.ci__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ci__main {
  flex: 1;
  min-width: 0;
}
.ci__name {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
  font-size: 12px;
  line-height: 1.3;
}
.ci__name strong {
  font-weight: 600;
  color: var(--sf-text-2);
}
.lv {
  display: inline-flex;
  align-items: center;
  height: 14px;
  padding: 0 4px;
  border-radius: 3px;
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #fff;
  line-height: 1;
}
.lv--6 {
  background: linear-gradient(135deg, #ff5b5b, #ff8a3d);
}
.lv--4 {
  background: linear-gradient(135deg, #4f8cff, #6cc5ff);
}
.lv--low {
  background: #9aa6b8;
}
.up {
  display: inline-flex;
  align-items: center;
  height: 14px;
  padding: 0 4px;
  border-radius: 3px;
  font-size: 8px;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #fb7299, #ff9ebb);
  line-height: 1;
}
.up--mini {
  margin-left: 4px;
  transform: scale(0.9);
  transform-origin: left center;
}
.vip {
  font-size: 8px;
  padding: 0 4px;
  height: 14px;
  display: inline-flex;
  align-items: center;
  border-radius: 3px;
  color: #b45309;
  background: rgba(251, 191, 36, 0.2);
  font-weight: 700;
}
.pinned {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 9px;
  color: var(--sf-flow-1);
}
.ci__content {
  margin-top: 5px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--sf-text);
}
.ci__pics {
  display: flex;
  gap: 5px;
  margin-top: 7px;
  flex-wrap: wrap;
}
.ci__pics img {
  width: 84px;
  height: 84px;
  object-fit: cover;
  border-radius: 8px;
  background: var(--sf-raise-3);
}
.ci__uplike {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 7px;
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--sf-raise-3);
  color: var(--sf-text-3);
  font-size: 9.5px;
}
.ci__foot {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 7px;
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.ci__meta {
  color: var(--sf-text-3);
  font-size: 10.5px;
  white-space: nowrap;
}
.ci__reply {
  color: var(--sf-text-2);
  font-size: 10.5px;
  font-weight: 500;
}
.ci__act {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-height: 28px;
  padding: 0 2px;
  color: var(--sf-text-3);
  font-size: 10.5px;
}
.ci__act.is-on {
  color: var(--sf-flow-1);
}
.ci__act:active {
  opacity: 0.65;
}
.ci__more-wrap {
  position: relative;
}
.ci__menu {
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 10;
  min-width: 92px;
  padding: 4px;
  border-radius: 10px;
  background: var(--sf-raise-2);
  border: 1px solid var(--sf-line);
  box-shadow: var(--sf-shadow);
  display: flex;
  flex-direction: column;
}
.ci__menu button {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 8px;
  border-radius: 7px;
  font-size: 11px;
  color: var(--sf-text);
  text-align: left;
}
.ci__menu button:active {
  background: var(--sf-line);
}
.ci__replies {
  margin-top: 9px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  cursor: pointer;
}
.rp {
  display: block;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--sf-text);
  padding: 2px 0;
}
.rp__name {
  font-weight: 600;
  color: var(--sf-text-2);
}
.rp__colon {
  color: var(--sf-text-3);
}
.rp__text {
  color: var(--sf-text);
}
.rp__like {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: 6px;
  font-size: 10px;
  color: var(--sf-text-3);
  white-space: nowrap;
}
.ci__replies-foot {
  display: flex;
  align-items: center;
  gap: 3px;
  margin-top: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--sf-link);
}
</style>
