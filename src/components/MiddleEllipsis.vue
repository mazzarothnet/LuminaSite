<template>
  <span class="middle-ellipsis-wrap" @click="copyText">
    <span v-if="preText" class="prefix">{{ preText }}</span>
    <span ref="rootEl" class="middle-ellipsis" :title="text">{{
      displayText
    }}</span>

    <span class="copy-btn" :class="{ 'copied': isCopied }"
      ><el-icon><component :is="copyIcon" /></el-icon
    ></span>
  </span>
</template>

<script setup>
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
} from "vue";
import { useClipboard } from "@vueuse/core";
import { CopyDocument, Check } from "@element-plus/icons-vue";

const props = defineProps({
  text: { type: String, required: true },
  // 如果不传，将根据父元素可用宽度动态计算
  maxLength: { type: Number, default: null },
  // 仅展示在渲染文本前的提示词，不参与省略计算
  preText: { type: String, default: "" },
});

// 复制状态管理
const isCopied = ref(false);
let copyTimer = null;

// 复制图标计算属性
const copyIcon = computed(() => {
  return isCopied.value ? Check : CopyDocument;
});

// 复制
const { copy, isSupported } = useClipboard();
const copyText = async () => {
  try {
    await copy(props.text);
    // ElMessage.success("复制成功");
    
    // 设置复制成功状态
    isCopied.value = true;
    
    // 清除之前的定时器
    if (copyTimer) {
      clearTimeout(copyTimer);
    }
    
    // 3秒后恢复图标
    copyTimer = setTimeout(() => {
      isCopied.value = false;
      copyTimer = null;
    }, 3000);
  } catch (err) {
    // ElMessage.error("复制失败: " + err.message);
  }
};

function truncateMiddle(text, maxLength) {
  if (!text) return "";
  const safeMax = Math.max(3, maxLength);
  if (text.length <= safeMax) return text;
  // 再省略多一位字符，避免意外的遮挡情况
  const headLen = Math.max(0, Math.ceil((safeMax - 3) / 2));
  const tailLen = Math.max(0, Math.floor((safeMax - 3) / 2));
  return text.slice(0, headLen) + "..." + text.slice(text.length - tailLen);
}

// 渲染文本
const displayText = ref("");

// 元素引用与观察者
const rootEl = ref(null);
let resizeObserver = null;

// 计算指定文本的像素宽度
function createTextMeasurer(el) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => 0;
  const cs = window.getComputedStyle(el);
  // 尽量还原字体特征
  const font = cs.font || `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  ctx.font = font;
  return (text) => ctx.measureText(text).width;
}

function fitToWidth(text, maxPixelWidth, measure) {
  if (!text) return "";
  if (measure(text) <= maxPixelWidth) return text;
  let lo = 3;
  let hi = text.length;
  let best = "...";
  while (lo <= hi) {
    const mid = Math.max(3, Math.floor((lo + hi) / 2));
    // 再省略多一位字符，避免意外的遮挡情况
    const headLen = Math.max(0, Math.ceil((mid - 3) / 2));
    const tailLen = Math.max(0, Math.floor((mid - 3) / 2));
    const candidate =
      text.slice(0, headLen) + "..." + text.slice(text.length - tailLen);
    if (measure(candidate) <= maxPixelWidth) {
      best = candidate;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return best;
}

function recompute() {
  const text = props.text || "";
  // 如果传入了 maxLength，则按字符长度处理
  if (typeof props.maxLength === "number" && !Number.isNaN(props.maxLength)) {
    displayText.value = truncateMiddle(text, props.maxLength);
    return;
  }

  // 否则根据可用宽度动态计算
  const el = rootEl.value;
  if (!el) {
    displayText.value = text;
    return;
  }

  // 可用宽度 = 包裹容器宽度 - 前缀宽度 - 复制按钮宽度
  const wrapper = el.parentElement;
  const wrapperWidth = wrapper ? wrapper.getBoundingClientRect().width : 0;
  const prefixEl = wrapper ? wrapper.querySelector(".prefix") : null;
  const prefixWidth = prefixEl ? prefixEl.getBoundingClientRect().width : 0;
  const copyEl = wrapper ? wrapper.querySelector(".copy-btn") : null;
  const copyWidth = copyEl ? copyEl.getBoundingClientRect().width : 0;
  const availableWidth = Math.max(0, wrapperWidth - prefixWidth - copyWidth);
  if (!availableWidth) {
    displayText.value = text;
    return;
  }
  const measure = createTextMeasurer(el);
  displayText.value = fitToWidth(text, availableWidth, measure);
}

onMounted(async () => {
  await nextTick();
  recompute();
  const el = rootEl.value;
  if (!el) return;
  if (window.ResizeObserver) {
    resizeObserver = new ResizeObserver(() => {
      recompute();
    });
    // 观察自身、包裹容器、前缀与复制按钮的宽度变化
    resizeObserver.observe(el);
    const wrapper = el.parentElement;
    if (wrapper) {
      resizeObserver.observe(wrapper);
      const prefixEl = wrapper.querySelector(".prefix");
      if (prefixEl) resizeObserver.observe(prefixEl);
      const copyEl = wrapper.querySelector(".copy-btn");
      if (copyEl) resizeObserver.observe(copyEl);
    }
  } else {
    window.addEventListener("resize", recompute);
  }
});

onBeforeUnmount(() => {
  if (resizeObserver) {
    try {
      resizeObserver.disconnect();
    } catch {}
    resizeObserver = null;
  } else {
    window.removeEventListener("resize", recompute);
  }
  
  // 清理复制定时器
  if (copyTimer) {
    clearTimeout(copyTimer);
    copyTimer = null;
  }
});

watch(
  () => props.text,
  () => {
    recompute();
  }
);
watch(
  () => props.maxLength,
  () => {
    recompute();
  }
);
</script>

<style scoped>
.middle-ellipsis-wrap {
  display: inline-flex;
  align-items: center;
  width: 100%;
  max-width: 100%;
  vertical-align: bottom;
  cursor: pointer;
}

.prefix {
  white-space: nowrap;
}

.middle-ellipsis {
  display: inline-block;
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: bottom;
}

.copy-btn {
  display: flex;
  align-items: center;
  white-space: nowrap;
  padding-left: 8px;
  cursor: pointer;
  color: #ffffff;
  font-size: 18px;
}

.copy-btn.copied {
  color: rgb(60, 238, 125);
}
</style>
