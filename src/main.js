// import { createApp } from 'vue'
// import App from './App.vue'
// createApp(App).mount('#app')
import { createApp } from "vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import App from "./App.vue";
import router from "./router"; // 引入路由
import * as ElementPlusIconsVue from "@element-plus/icons-vue"; // 引入图标

import "element-plus/theme-chalk/dark/css-vars.css";
import "./assets/styles/dark/css-vars.css";

const app = createApp(App);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

app.use(ElementPlus);
app.use(router); // 挂载路由
app.mount("#app");
