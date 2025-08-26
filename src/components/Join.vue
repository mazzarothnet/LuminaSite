<template>
  <div>
    <!-- 加入我们 -->
    <div :class="joinContainerClass">
      <!-- 加入我们 -->
      <div class="join-desc-wrap" :style="!props.haveBg ? { padding: 0 } : null">
        <div class="join-title" data-aos="fade-up" data-aos-delay="200">加入我们</div>
        <div class="join-desc" data-aos="fade-up" data-aos-delay="300">
          我们是一个刚刚起步的社区项目，就像一个刚刚出生的婴儿，欢迎大家加入这个项目，我们一起来将这个”婴儿”抚养长大。
        </div>
        <div class="join-desc" data-aos="fade-up" data-aos-delay="400">欢迎加入 Mazzaroth社区！</div>
        <div class="discord-btn" data-aos="fade-up" data-aos-delay="600">DISCORD</div>
      </div>
      <!-- 关注我们 -->
      <div class="follow-wrap">
        <div class="follow-title" data-aos="fade-up" data-aos-delay="200">FOLLOW US</div>
        <div class="follow-btns">
          <img class="follow-btn" src="../assets/follow-1@3x.png" data-aos="fade-up" data-aos-delay="300" />
          <img class="follow-btn" src="../assets/follow-2@3x.png" data-aos="fade-up" data-aos-delay="400" />
          <img class="follow-btn" src="../assets/follow-3@3x.png" data-aos="fade-up" data-aos-delay="500" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  haveBg: {
    type: Boolean,
    default: true
  }
})

// 计算样式类
const joinContainerClass = computed(() =>
  props.haveBg ? 'join-container' : 'join-container no-bg'
)
</script>
<style scoped lang="scss">
.join-container {
  background-image: url("../assets/home-bg-3@1x.png");
  background-position: top;
  background-size: 702px;
  background-repeat: no-repeat;
  text-align: center;
}
.no-bg {
  background-image: none !important;
}
.join-desc-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  // margin-bottom: 80px;
  margin-bottom: 32px;
  padding-top: 315px;
  .join-title {
    font-weight: 900;
    font-size: 24px;
    line-height: 29px;
    color: #ffffff;
    margin-bottom: 28px;
    margin-top: 40px;
  }
  .join-desc {
    font-size: 16px;
    line-height: 24px;
    color: #ffffff;
  }
  .discord-btn {
    width: 120px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #9100ff;
    border-radius: 8px;
    font-size: 16px;
    color: #ffffff;
    margin-top: 28px;
    margin-bottom: 40px;
  }
}
.follow-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  padding-bottom: 40px;
  .follow-title {
    font-weight: 900;
    font-size: 24px;
    line-height: 29px;
    color: #ffffff;
  }
  .follow-btns {
    display: flex;
    flex-direction: row;
    gap: 28px;
    .follow-btn {
      width: 40px;
      height: 40px;
      cursor: pointer;
    }
  }
}
</style>
