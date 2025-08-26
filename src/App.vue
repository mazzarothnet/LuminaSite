<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useBreakpoints } from "@vueuse/core";

// 可以全局注册aos
import AOS from 'aos'
import 'aos/dist/aos.css'

const route = useRoute();
const router = useRouter();
const scrollY = ref(0);
const activeIndex = ref("");

// 根据断点切换是否启用菜单省略（<768px 启用）
const breakpoints = useBreakpoints({ md: 768 });
const isMobile = breakpoints.smaller("md");

const handleScroll = () => {
  scrollY.value = window.scrollY;
};

// 监听路由变化，更新激活的菜单项
watch(
  () => route.path,
  (newPath) => {
    // 使用 nextTick 确保 DOM 更新后再设置激活状态
    activeIndex.value = "";
    nextTick(() => {
      activeIndex.value = newPath;
    });
  }
);

onMounted(() => {
  // 初始化AOS
  AOS.init({
    // 全局设置
    duration: 800,        // 动画持续时间
    easing: 'ease-in-out', // 缓动函数
    once: true,          // 是否只执行一次
    mirror: false,        // 是否在滚动时镜像动画
    anchorPlacement: 'top-bottom', // 锚点位置
    offset: 120,          // 偏移量
    delay: 0,             // 延迟时间
    // 禁用设置
    disable: false,       // 禁用AOS
    startEvent: 'DOMContentLoaded', // 开始事件
    initClassName: 'aos-init',      // 初始化类名
    animatedClassName: 'aos-animate', // 动画类名
    useClassNames: false,           // 是否使用类名
    disableMutationObserver: false, // 禁用突变观察器
    debounceDelay: 50,              // 防抖延迟
    throttleDelay: 99,              // 节流延迟
  })



  window.addEventListener("scroll", handleScroll);

  // 根据当前路由设置激活的菜单项
  const currentPath = route.path;
  nextTick(() => {
    activeIndex.value = currentPath;
  });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const menuItems = ref([
  { path: "/", title: "关于MZ" },
  { path: "/development", title: "未来发展" },
  { path: "/developer", title: "开发者资源" },
  { path: "/contact-us", title: "联系我们" },
]);

const drawer = ref(false)
</script>

<template>
  <div id="app">
    <el-menu mode="horizontal" router :default-active="activeIndex" class="page-nav-container" :ellipsis="false" :style="{
      backgroundColor:
        scrollY > 0
          ? `rgba(16, 21, 26, ${Math.min(scrollY / 100, 0.8)})`
          : 'transparent',
      backdropFilter: scrollY > 0 ? 'blur(10px)' : 'none',
      transition: 'all 0.1s ease',
      zIndex: 99,
    }">
      <el-menu-item index="/" class="nav-logo-container">
        <img style="width: 36px; height: 36px" src="./assets/nav-logo@3x.png" />
        <div class="nav-title">Mazzaroth</div>
      </el-menu-item>
      <!-- 桌面端菜单项 -->
      <el-menu-item v-show="!isMobile" v-for="item in menuItems" :key="item.path" :index="item.path">
        <div class="nav-item">{{ item.title }}</div>
      </el-menu-item>
      <!-- 移动端折叠菜单 -->
      <el-menu-item v-if="isMobile">
        <div class="nav-item" @click="drawer = true">
          <el-icon size="24" style="margin-right: 0;"><svg t="1755252100047" class="icon" viewBox="0 0 1024 1024"
              version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9704" width="512" height="512">
              <path
                d="M109.714286 292.571429h804.571428c21.942857 0 36.571429-21.942857 36.571429-43.885715 0-14.628571-14.628571-29.257143-36.571429-29.257143h-804.571428c-21.942857 0-36.571429 14.628571-36.571429 36.571429 0 14.628571 14.628571 36.571429 36.571429 36.571429zM914.285714 512h-804.571428c-21.942857 0-36.571429 14.628571-36.571429 36.571429 0 14.628571 14.628571 36.571429 36.571429 36.571428h804.571428c21.942857 0 36.571429-21.942857 36.571429-43.885714 0-14.628571-14.628571-29.257143-36.571429-29.257143zM914.285714 804.571429h-804.571428c-21.942857 0-36.571429 14.628571-36.571429 36.571428s14.628571 36.571429 36.571429 36.571429h804.571428c21.942857 0 36.571429-21.942857 36.571429-36.571429 0-21.942857-14.628571-36.571429-36.571429-36.571428z"
                fill="#ffffff" p-id="9705"></path>
            </svg></el-icon>
        </div>
      </el-menu-item>
    </el-menu>
    <!-- 菜单抽屉 -->
    <el-drawer v-if="isMobile" class="no-animation-drawer" v-model="drawer" :close-on-click-modal="false"
      style="min-width: 312px;background-color: #101828;">
      <el-menu class="drawer-menu-container" mode="vertical" router :default-active="activeIndex" :ellipsis="false"
        @select="drawer = false">
        <el-menu-item v-for="item in menuItems" :key="item.path" :index="item.path">
          <div class="nav-item">{{ item.title }}</div>
        </el-menu-item>
      </el-menu>
    </el-drawer>
    <!-- 路由内容渲染区域 -->
    <router-view style="margin-top: 86px; margin-bottom: 57px;"></router-view>
  </div>
</template>

<style>
body {
  background-color: var(--el-bg-color) !important;
}

body {
  margin: 0;
  padding: 0;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.nav-title {
  font-size: 24px;
  margin-left: 8px;
  font-weight: bold;
}

.nav-item {
  font-size: 16px;
}

.el-menu--horizontal>.el-menu-item:nth-child(1) {
  margin-right: auto;
}

.el-menu--horizontal {
  --el-menu-horizontal-height: 86px;
}

.page-nav-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
}

.drawer-menu-container {
  border: none !important;
}
</style>
