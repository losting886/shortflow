<template>
  <nav class="nav" role="tablist">
    <button class="nav__item" :class="{ 'is-on': ui.view === 'home' }" @click="setView('home')">
      <Icon name="home" :size="21" :stroke="ui.view === 'home' ? 2 : 1.7" />
      <span>首页</span>
    </button>
    <button class="nav__item" :class="{ 'is-on': ui.view === 'hot' }" @click="setView('hot')">
      <Icon name="flame" :size="21" :stroke="ui.view === 'hot' ? 2 : 1.7" />
      <span>热门</span>
    </button>

    <button class="nav__mid" :class="{ 'is-on': ui.view === 'search' }" aria-label="搜索" @click="setView('search')">
      <Icon name="search" :size="22" :stroke="2" />
    </button>

    <button class="nav__item" :class="{ 'is-on': ui.view === 'me' }" @click="setView('me')">
      <span class="nav__avatar" :class="{ 'is-on': ui.view === 'me' }">
        <img v-if="flow.status?.avatar" :src="flow.status.avatar" alt="" />
        <Icon v-else name="user" :size="19" />
      </span>
      <span>我的</span>
    </button>
    <button class="nav__item" :class="{ 'is-on': ui.view === 'settings' }" @click="setView('settings')">
      <Icon name="settings" :size="21" :stroke="ui.view === 'settings' ? 2 : 1.7" />
      <span>设置</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import Icon from './Icon.vue';
import { flow, setView, ui } from '../lib/state';
</script>

<style scoped>
.nav {
  position: relative;
  z-index: 40;
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: calc(56px + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: var(--sf-nav-bg);
  border-top: 1px solid var(--sf-line);
}
.nav__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 56px;
  color: var(--sf-text-3);
  font-size: 10px;
  transition: color var(--sf-t-fast);
}
.nav__item.is-on {
  color: var(--sf-text);
  font-weight: 600;
}
.nav__item:active {
  opacity: 0.7;
}
.nav__avatar {
  width: 21px;
  height: 21px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  border: 1.5px solid currentColor;
}
.nav__avatar.is-on {
  border-color: var(--sf-flow-1);
}
.nav__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.nav__mid {
  width: 48px;
  height: 48px;
  margin: 0 4px 4px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  color: #fff;
  background: linear-gradient(135deg, var(--sf-flow-1), var(--sf-flow-2));
  box-shadow: 0 10px 22px -10px var(--sf-flow-1);
  transition: transform var(--sf-t-fast) var(--sf-ease);
}
.nav__mid:active {
  transform: scale(0.92);
}
.nav__mid.is-on {
  box-shadow: 0 0 0 2px var(--sf-bg), 0 0 0 4px var(--sf-flow-1);
}
</style>
