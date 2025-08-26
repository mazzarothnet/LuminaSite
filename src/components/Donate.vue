<template>
  <div>
    <!-- 公开捐赠 -->
    <div :class="donateContainerClass">
      <div class="donate-title-wrap">
        <div class="donate-title" data-aos="fade-up" data-aos-delay="200">欢迎公开捐赠</div>
        <div class="donate-desc" data-aos="fade-up" data-aos-delay="300">通过加密货币结账进行简单捐赠</div>
      </div>
      <div class="donate-wallet-wrap" data-aos="fade-up" data-aos-delay="350">
        <MiddleEllipsis
          preText="地址："
          text="0x112240eD817111ba89Ebfceb51A54A1aFb667eA0"
        />
      </div>
      <div class="wallet-desc-wrap" data-aos="fade-up" data-aos-delay="450">
        <div class="person-desc-text">
          钱包由社区的 4 名成员（XX、XX、XXX、XXX）管理，他们通过公开投票当选为财务主管。
        </div>
        <div class="wallet-desc">
          这是一个采用 2/4 签名公式的多重签名钱包，<br />
          因此至少需要 2 名财务主管签署支出交易才能进行交换。<br />
          所有支出信息均在 #devfund通道中公布，<br />
          并根据 # funding-pools或 #votes通道中的公开投票结果执行。
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import MiddleEllipsis from "@/components/MiddleEllipsis.vue";

// 定义 props
const props = defineProps({
  haveBg: {
    type: Boolean,
    default: true,
  },
});
// 计算样式类
const donateContainerClass = computed(() =>
  props.haveBg ? "donate-container" : "donate-container no-bg"
);
</script>
<style scoped lang="scss">
.donate-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 232px 0 0 0;
  margin-top: 40px;

  background-image: url("../assets/home-bg-4@1x.png");
  background-position: top;
  background-size: 682px;
  background-repeat: no-repeat;
  .donate-title-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    .donate-title {
      font-weight: 900;
      font-size: 24px;
      line-height: 24px;
      color: #ffffff;
    }
    .donate-desc {
      font-size: 16px;
      line-height: 24px;
      color: #ffffff;
    }
  }
  .donate-wallet-wrap {
    width: 80%;
    max-width: 531px;
    text-align: center;
    font-weight: 900;
    font-size: 18px;
    line-height: 24px;
    color: #ffffff;

    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 20px 40px;
    background: linear-gradient(90deg, #8800d1 0%, #4c00e4 100%);
    border-radius: 2080px;

    margin: 21px 0 57px 0;
  }
  .wallet-desc-wrap {
    width: 100vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 61px 24px;
    box-sizing: border-box;
    gap: 32px;
    background: rgba(113, 79, 153, 0.18);

    .person-desc-text {
      font-size: 16px;
      line-height: 24px;
      color: rgba(255, 255, 255, 0.5);
      text-align: center;
    }
    .wallet-desc {
      font-size: 16px;
      line-height: 28px;
      color: #ffffff;
      text-align: center;
    }
  }
  .site-desc {
    font-size: 16px;
    line-height: 28px;
    color: #8b8b8b;
    margin: 57px 0;
  }
}
.no-bg {
  background-image: none !important;
  padding-top: 0 !important;
}
</style>
