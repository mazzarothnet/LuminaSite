// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// 导入页面组件（按需引入）
import Home from '../views/Home.vue'
import Developer from '../views/Developer.vue'
import Development from '../views/Development.vue'
import ContactUs from '../views/ContactUs.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home, // 这里设置初始页面
    meta: { title: '首页' } // 可选元信息
  },
  {
    path: '/developer',
    name: 'Developer',
    component: Developer,
  },
  {
    path: '/development',
    name: 'Development',
    component: Development,
  },
  {
    path: '/contact-us',
    name: 'ContactUs',
    component: ContactUs,
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 如果有保存的位置（浏览器前进后退），则恢复到该位置
    if (savedPosition) {
      return savedPosition;
    }
    // 否则滚动到顶部
    return { top: 0 };
  }
})

export default router