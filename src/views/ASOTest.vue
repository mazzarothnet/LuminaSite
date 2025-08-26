<!-- 淡入动画   全部都是淡入动画，偶尔需要设置延迟时间，以及需要设置刷新页面只有一次动画data-aos-once="true" -->

<!-- <template>
  <div class="aos-test-container">
    <h1>AOS 动画效果展示</h1>

    <section class="animation-section">
      <h2>淡入动画 (Fade Animations)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up">fade-up</div>
        <div class="demo-item" data-aos="fade-down">fade-down</div>
        <div class="demo-item" data-aos="fade-right">fade-right</div>
        <div class="demo-item" data-aos="fade-left">fade-left</div>
        <div class="demo-item" data-aos="fade-up-right">fade-up-right</div>
        <div class="demo-item" data-aos="fade-up-left">fade-up-left</div>
        <div class="demo-item" data-aos="fade-down-right">fade-down-right</div>
        <div class="demo-item" data-aos="fade-down-left">fade-down-left</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>翻转动画 (Flip Animations)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="flip-left">flip-left</div>
        <div class="demo-item" data-aos="flip-right">flip-right</div>
        <div class="demo-item" data-aos="flip-up">flip-up</div>
        <div class="demo-item" data-aos="flip-down">flip-down</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>滑动动画 (Slide Animations)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="slide-up">slide-up</div>
        <div class="demo-item" data-aos="slide-down">slide-down</div>
        <div class="demo-item" data-aos="slide-right">slide-right</div>
        <div class="demo-item" data-aos="slide-left">slide-left</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>缩放动画 (Zoom Animations)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="zoom-in">zoom-in</div>
        <div class="demo-item" data-aos="zoom-in-up">zoom-in-up</div>
        <div class="demo-item" data-aos="zoom-in-down">zoom-in-down</div>
        <div class="demo-item" data-aos="zoom-in-left">zoom-in-left</div>
        <div class="demo-item" data-aos="zoom-in-right">zoom-in-right</div>
        <div class="demo-item" data-aos="zoom-out">zoom-out</div>
        <div class="demo-item" data-aos="zoom-out-up">zoom-out-up</div>
        <div class="demo-item" data-aos="zoom-out-down">zoom-out-down</div>
        <div class="demo-item" data-aos="zoom-out-left">zoom-out-left</div>
        <div class="demo-item" data-aos="zoom-out-right">zoom-out-right</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>动画持续时间 (Duration)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up" data-aos-duration="300">300ms</div>
        <div class="demo-item" data-aos="fade-up" data-aos-duration="600">600ms</div>
        <div class="demo-item" data-aos="fade-up" data-aos-duration="1000">1000ms</div>
        <div class="demo-item" data-aos="fade-up" data-aos-duration="2000">2000ms</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>动画延迟 (Delay)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up" data-aos-delay="0">0ms</div>
        <div class="demo-item" data-aos="fade-up" data-aos-delay="200">200ms</div>
        <div class="demo-item" data-aos="fade-up" data-aos-delay="400">400ms</div>
        <div class="demo-item" data-aos="fade-up" data-aos-delay="600">600ms</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>缓动函数 (Easing)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up" data-aos-easing="linear">linear</div>
        <div class="demo-item" data-aos="fade-up" data-aos-easing="ease">ease</div>
        <div class="demo-item" data-aos="fade-up" data-aos-easing="ease-in">ease-in</div>
        <div class="demo-item" data-aos="fade-up" data-aos-easing="ease-out">ease-out</div>
        <div class="demo-item" data-aos="fade-up" data-aos-easing="ease-in-out">ease-in-out</div>
        <div class="demo-item" data-aos="fade-up" data-aos-easing="ease-in-back">ease-in-back</div>
        <div class="demo-item" data-aos="fade-up" data-aos-easing="ease-out-back">ease-out-back</div>
        <div class="demo-item" data-aos="fade-up" data-aos-easing="ease-in-out-back">ease-in-out-back</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>锚点位置 (Anchor Placement)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="top-bottom">top-bottom</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="center-bottom">center-bottom</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom">bottom-bottom</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="top-center">top-center</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="center-center">center-center</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="bottom-center">bottom-center</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="top-top">top-top</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="center-top">center-top</div>
        <div class="demo-item" data-aos="fade-up" data-aos-anchor-placement="bottom-top">bottom-top</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>偏移 (Offset)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up" data-aos-offset="0">offset: 0</div>
        <div class="demo-item" data-aos="fade-up" data-aos-offset="100">offset: 100</div>
        <div class="demo-item" data-aos="fade-up" data-aos-offset="200">offset: 200</div>
        <div class="demo-item" data-aos="fade-up" data-aos-offset="300">offset: 300</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>重复动画 (Once/Always)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up" data-aos-once="true">once: true</div>
        <div class="demo-item" data-aos="fade-up" data-aos-once="false">once: false</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>镜像动画 (Mirror)</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="fade-up" data-aos-mirror="true">mirror: true</div>
        <div class="demo-item" data-aos="fade-up" data-aos-mirror="false">mirror: false</div>
      </div>
    </section>

    <section class="animation-section">
      <h2>组合示例</h2>
      <div class="demo-grid">
        <div class="demo-item" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200"
          data-aos-easing="ease-in-out">组合效果</div>
        <div class="demo-item" data-aos="flip-up" data-aos-duration="800" data-aos-delay="400"
          data-aos-easing="ease-out-back">组合效果2</div>
        <div class="demo-item" data-aos="slide-right" data-aos-duration="1200" data-aos-delay="600"
          data-aos-easing="ease-in-out-back">组合效果3</div>
      </div>
    </section>

    <div class="scroll-trigger-area">
      <h2>滚动到此处触发动画</h2>
      <div class="demo-item" data-aos="fade-up" data-aos-anchor=".scroll-trigger-area">锚点触发</div>
    </div>
  </div>
</template>
<script setup>
import { onMounted } from 'vue'

</script>
<style scoped lang="scss">
// .aos-test-container {
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 20px;
//   font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

//   h1 {
//     text-align: center;
//     color: #333;
//     margin-bottom: 40px;
//     font-size: 2.5rem;
//   }
// }

// .animation-section {
//   margin-bottom: 80px;

//   h2 {
//     color: #555;
//     border-bottom: 3px solid #007bff;
//     padding-bottom: 15px;
//     margin-bottom: 40px;
//     font-size: 1.8rem;
//   }
// }

// .demo-grid {
//   display: flex;
//   flex-direction: column;
//   gap: 40px;
//   margin-bottom: 40px;
// }

// .demo-item {
//   background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//   color: white;
//   padding: 40px 30px;
//   border-radius: 15px;
//   text-align: center;
//   font-weight: 600;
//   font-size: 18px;
//   box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
//   transition: transform 0.3s ease, box-shadow 0.3s ease;
//   min-height: 100px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   width: 100%;

//   &:hover {
//     transform: translateY(-8px);
//     box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
//   }
// }

// .scroll-trigger-area {
//   background: #f8f9fa;
//   padding: 50px;
//   border-radius: 20px;
//   text-align: center;
//   margin-top: 60px;
//   border: 3px dashed #007bff;

//   h2 {
//     color: #007bff;
//     margin-bottom: 30px;
//     font-size: 1.8rem;
//   }

//   .demo-item {
//     background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
//     width: 100%;
//     margin: 0 auto;
//   }
// }

// // 响应式设计
// @media (max-width: 768px) {
//   .aos-test-container {
//     padding: 15px;

//     h1 {
//       font-size: 2rem;
//     }
//   }

//   .demo-grid {
//     gap: 30px;
//   }

//   .demo-item {
//     padding: 30px 20px;
//     font-size: 16px;
//     min-height: 80px;
//   }

//   .animation-section h2 {
//     font-size: 1.5rem;
//   }
// }

// 添加一些额外的视觉效果
.animation-section:nth-child(even) {
  .demo-item {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }
}

.animation-section:nth-child(3n) {
  .demo-item {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }
}

.animation-section:nth-child(4n) {
  .demo-item {
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  }
}

.animation-section:nth-child(5n) {
  .demo-item {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  }
}
</style> -->