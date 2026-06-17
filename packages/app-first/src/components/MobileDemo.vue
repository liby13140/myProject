<script setup>
import { ref } from 'vue'

// 演示数据：所有尺寸照 375px 设计稿直接写 px，构建时自动转 vw 等比缩放
const banners = ['新人专享 · 首单立减 ¥30', '618 年中大促 · 全场 5 折起']
const activeBanner = ref(0)

const categories = [
  { icon: '🔥', name: '热门' },
  { icon: '🎁', name: '福利' },
  { icon: '⚡', name: '秒杀' },
  { icon: '🛒', name: '购物' },
  { icon: '📦', name: '订单' },
  { icon: '💳', name: '钱包' },
  { icon: '🎮', name: '游戏' },
  { icon: '⋯', name: '更多' },
]

const goods = [
  { title: '无线蓝牙耳机 降噪入耳式', price: 199, origin: 299, sold: 1280 },
  { title: '便携保温杯 316 不锈钢 500ml', price: 89, origin: 139, sold: 860 },
  { title: '机械键盘 客制化热插拔 87 键', price: 329, origin: 459, sold: 542 },
  { title: '智能手环 心率血氧监测', price: 159, origin: 229, sold: 2030 },
]

const tabs = [
  { icon: '🏠', name: '首页' },
  { icon: '🔍', name: '分类' },
  { icon: '🛍️', name: '购物车' },
  { icon: '👤', name: '我的' },
]
const activeTab = ref(0)
</script>

<template>
  <div class="page">
    <!-- 顶部导航：含刘海屏安全区 -->
    <header class="navbar">
      <span class="nav-title">商城</span>
      <div class="search">
        <span class="search-icon">🔍</span>
        <span class="search-ph">搜索你想要的商品</span>
      </div>
    </header>

    <!-- 轮播 banner -->
    <section class="banner" @click="activeBanner = (activeBanner + 1) % banners.length">
      <p class="banner-text">{{ banners[activeBanner] }}</p>
      <div class="dots">
        <span
          v-for="(b, i) in banners"
          :key="i"
          class="dot"
          :class="{ on: i === activeBanner }"
        ></span>
      </div>
    </section>

    <!-- 金刚区：每行 4 个，自动换行 -->
    <nav class="cats">
      <div v-for="c in categories" :key="c.name" class="cat">
        <span class="cat-icon">{{ c.icon }}</span>
        <span class="cat-name">{{ c.name }}</span>
      </div>
    </nav>

    <!-- 商品双列瀑布 -->
    <section class="goods">
      <h2 class="section-title">为你推荐</h2>
      <div class="grid">
        <article v-for="g in goods" :key="g.title" class="card">
          <div class="thumb">{{ g.title.slice(0, 1) }}</div>
          <p class="g-title">{{ g.title }}</p>
          <div class="g-price">
            <span class="now">¥{{ g.price }}</span>
            <span class="origin">¥{{ g.origin }}</span>
          </div>
          <p class="g-sold">已售 {{ g.sold }} 件</p>
        </article>
      </div>
    </section>

    <!-- 底部固定 tab bar：含安全区 -->
    <footer class="tabbar">
      <button
        v-for="(t, i) in tabs"
        :key="t.name"
        class="tab"
        :class="{ on: i === activeTab }"
        type="button"
        @click="activeTab = i"
      >
        <span class="tab-icon">{{ t.icon }}</span>
        <span class="tab-name">{{ t.name }}</span>
      </button>
    </footer>
  </div>
</template>

<style scoped>
/* 所有 px 会被 postcss-px-to-viewport 转成 vw（font-size 除外，保持固定 px） */
.page {
  width: 375px; /* → 100vw，铺满屏宽 */
  min-height: 100svh;
  margin: 0 auto;
  padding-bottom: calc(64px + env(safe-area-inset-bottom)); /* 给底部 tabbar 留位 */
  box-sizing: border-box;
  background: #f5f5f7;
  text-align: left;
}

/* 顶部导航 */
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: calc(8px + env(safe-area-inset-top)) 16px 8px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--accent, #aa3bff);
}
.nav-title {
  font-size: 18px; /* 固定 px：不随屏宽缩放，保证可读 */
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
}
.search {
  flex: 1;
  height: 34px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  border-radius: 17px;
  background: rgba(255, 255, 255, 0.92);
}
.search-icon {
  font-size: 14px;
}
.search-ph {
  font-size: 13px;
  color: #9a9a9a;
}

/* banner */
.banner {
  position: relative;
  height: 140px;
  margin: 12px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: linear-gradient(135deg, #ff7a45, #ff4d4f);
  box-shadow: 0 6px 16px rgba(255, 77, 79, 0.25);
}
.banner-text {
  font-size: 20px;
  font-weight: 600;
}
.dots {
  position: absolute;
  bottom: 10px;
  display: flex;
  gap: 6px;
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
}
.dot.on {
  width: 16px;
  border-radius: 3px;
  background: #fff;
}

/* 金刚区 */
.cats {
  display: flex;
  flex-wrap: wrap;
  padding: 8px 4px;
  margin: 0 12px;
  border-radius: 12px;
  background: #fff;
}
.cat {
  width: 25%; /* 每行 4 个 */
  padding: 10px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.cat-icon {
  font-size: 26px;
}
.cat-name {
  font-size: 12px;
  color: #333;
}

/* 商品列表 */
.goods {
  padding: 16px 12px 0;
}
.section-title {
  font-size: 17px;
  font-weight: 600;
  color: #222;
  margin: 0 0 12px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* 固定双列 */
  gap: 10px;
}
.card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  padding-bottom: 10px;
}
.thumb {
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  color: #fff;
  background: linear-gradient(135deg, #c084fc, #aa3bff);
}
.g-title {
  font-size: 13px;
  line-height: 1.4;
  color: #222;
  margin: 8px 10px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.g-price {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 8px 10px 0;
}
.now {
  font-size: 17px;
  font-weight: 700;
  color: #ff4d4f;
}
.origin {
  font-size: 12px;
  color: #bbb;
  text-decoration: line-through;
}
.g-sold {
  font-size: 11px;
  color: #999;
  margin: 4px 10px 0;
}

/* 底部 tab bar */
.tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  display: flex;
  height: 64px;
  padding-bottom: env(safe-area-inset-bottom);
  background: #fff;
  border-top: 1px solid #ececec;
}
.tab {
  flex: 1;
  border: none;
  background: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  color: #999;
}
.tab.on {
  color: var(--accent, #aa3bff);
}
.tab-icon {
  font-size: 22px;
}
.tab-name {
  font-size: 11px;
}
</style>
