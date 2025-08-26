<template>
  <div class="development-container">
    <!-- 第一部分 -->
    <div class="development-desc-wrap">
      <div class="title" data-aos="fade-up" data-aos-delay="100">Mazzaroth的未来</div>
      <div class="desc-wrap">
        <div class="desc" data-aos="fade-up" data-aos-delay="150">
          Mazzaroth目标简称一个赋权任何人构建可靠且高效去中心化共识的系统。
        </div>
        <div class="desc" data-aos="fade-up" data-aos-delay="200">
          本部分将展示我们的路线图及当前开发的内容，当然也可以在GitHub上跟踪进度
        </div>
      </div>
    </div>
    <!-- 第二部分 -->
    <div class="progress-list-wrap">
      <el-row :gutter="20" justify="center">
        <el-col style="max-width: 480px;" v-for="(item, index) in progressList" :xs="24" :sm="12" :md="12" :lg="12"
          data-aos="fade-up" :data-aos-delay="(index * 100 + 300)">
          <div class="progress-item">
            <div class="progress-title">
              <div class="title">{{ item.title }}</div>
              <div class="progress">{{ item.progress }}%</div>
            </div>
            <div class="progress-wrap"><el-progress :show-text="false" :text-inside="true" :stroke-width="12"
                :percentage="item.progress" color="linear-gradient(90deg, rgba(99, 60, 201, 0) 0%, #A01FFF 100%)" />
            </div>
            <div class="progress-desc">{{ item.desc }}</div>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- 第三部分 -->
    <Join :haveBg="false" />
  </div>
</template>
<script setup>
import Join from '@/components/Join.vue'
const progressList = [
  { title: '实现支付功能并进行测试', progress: 30.2, desc: '预期TPS>1000，确认时间小于10S' },
  { title: '实现zk友好的形式化虚拟机并上线测试网络', progress: 30.2, desc: '预期TPS>1000，确认时间小于10S' },
  { title: '制定经济策略并上线正式网络', progress: 30.2, desc: '预期TPS>1000，确认时间小于10S' },
  { title: '实现基于Mazzaroth的去中心化社交网络，MBlog', progress: 30.2, desc: '后续对Mazzaroth的所有提案讨论将会迁移到MBlog' },
  { title: '实现基于Mazzaroth的去中心化代码托管平台Mhub', progress: 30.2, desc: 'Mazzaroth代码维护将会迁移至Mhub，至此Mazzaroth完全自举' },
  { title: '实现Mazzaroth Rollup、跨链桥等众多功能的支持', progress: 30.2, desc: '后续对Mazzaroth的所有提案讨论将会迁移到MBlog' },
]
</script>
<style scoped lang="scss">
.development-container {
  color: #ffffff;
  padding: 0 24px;

  .development-desc-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 28px;
    padding: 32px 0;
    text-align: center;

    .title {
      font-weight: 700;
      font-size: 24px;
    }

    .desc-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;

      .desc {
        font-size: 16px;
        line-height: 24px;
      }
    }
  }

  .progress-list-wrap {
    padding: 32px 0;

    .progress-item {
      max-width: 480px;
      box-sizing: border-box;
      padding: 24px;
      position: relative;
      // --c: #A01FFF; /* 边框颜色 */
      --c: #601299;
      /* 边框颜色 */
      --r: 12px;
      /* 圆角 */
      --bw: 2px;
      /* 边框粗细 */
      border-radius: var(--r);

      .progress-title {
        display: flex;
        flex-direction: row;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 16px;

        .title {
          font-weight: 700;
          font-size: 16px;
        }

        .progress {
          font-weight: 900;
          font-size: 18px;
          background: linear-gradient(180deg, #A01FFF 0%, #D9A5FF 100%);
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-left: 4px;
        }
      }

      .progress-wrap {
        margin-bottom: 16px;
      }

      .progress-desc {
        font-size: 12px;
        line-height: 15px;
      }

    }

    .progress-item::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: var(--bw);
      /* 边框粗细 */
      pointer-events: none;
      background:
        /* 顶部横线 */
        linear-gradient(90deg, var(--c), var(--c)) top/100% var(--bw) no-repeat,
        /* 左右竖线（向下渐隐） */
        linear-gradient(180deg, var(--c), transparent) left/var(--bw) 100% no-repeat,
        linear-gradient(180deg, var(--c), transparent) right/var(--bw) 100% no-repeat,
        /* 左上、右上圆角补齐 */
        radial-gradient(circle at top left, var(--c) 98%, transparent 100%) top left/calc(var(--r) + var(--bw)) calc(var(--r) + var(--bw)) no-repeat,
        radial-gradient(circle at top right, var(--c) 98%, transparent 100%) top right/calc(var(--r) + var(--bw)) calc(var(--r) + var(--bw)) no-repeat;

      /* 用遮罩把中间“挖空”，只保留描边区域 */
      -webkit-mask:
        linear-gradient(#000 0 0) content-box,
        linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      /* Safari */
      mask-composite: exclude;
      /* Chrome/Firefox */
    }
  }
}
</style>
