<template>
  <div>
    <!-- 页面第一部分 -->
    <div class="home-page-container">
      <div class="home-logo-wrap">
        <img data-aos="fade-up" data-aos-delay="100" class="mazzaroth-img" src="../assets/home-logo@3x.png" />
        <div data-aos="fade-up" data-aos-delay="150" class="mazzaroth-gradient-text">Mazzaroth</div>
      </div>
      <div class="home-desc-wrap" data-aos="fade-up" data-aos-delay="400">
        <div class="desc-title">全球首创·极速出块</div>
        <div class="desc-detail">
          Mazzaroth是全球最快的一个真正去中心化且完全可拓展的Layer-1区块链。它是基于区块有向无环图（BlockDAG）的分布式计算平台与智能合约协议——超高速交易与合约执行——基于强大的工作量证明（PoW）引擎构建。
        </div>
        <div class="desc-github">
          <div>允许开发者自行构建和运行去中心化的应用程序：</div>
          <div>
            <el-link
              href="https://github.com/mazzarothnet/mazzaroth"
              target="_blank"
              underline="never"
              ><div class="github-link">
                https://github.com/mazzarothnet/mazzaroth
              </div></el-link
            >
          </div>
        </div>
      </div>
    </div>
    <!-- 核心功能 -->
    <div class="core-container" data-aos="fade-up">
      <div class="core-title" data-aos="fade-up" data-aos-delay="200">核心功能</div>
      <el-row :gutter="40" class="column-layout">
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="core-items" data-aos="fade-up" data-aos-delay="300">
          <div class="core-functions-item">
            <img class="icon-item" src="../assets/core-functions-1@3x.png" />
            <div class="desc-head">快速交易</div>
            <div class="desc-wrap">
              允许多笔交易同时验证和上链，理论上可以在10秒内确认交易。
            </div>
          </div>
        </el-col>
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="core-items"  data-aos="fade-up" data-aos-delay="400">
          <div class="core-functions-item">
            <img class="icon-item" src="../assets/core-functions-2@3x.png" />
            <div class="desc-head">去中心化</div>
            <div class="desc-wrap">
              没有人能够控制 Mazzaroth。去中心化优先于任何功能支持或用户体验。
            </div>
          </div>
        </el-col>
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="core-items"  data-aos="fade-up" data-aos-delay="500">
          <div class="core-functions-item">
            <img class="icon-item" src="../assets/core-functions-3@3x.png" />
            <div class="desc-head">兼容拓展</div>
            <div class="desc-wrap">
              兼容任何区块链系统，在保证吞吐量的同时支持复杂智能合约，理论上，任何共识都可以在
              Mazzaroth 上达成。
            </div>
          </div>
        </el-col>
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="core-items"  data-aos="fade-up" data-aos-delay="600">
          <div class="core-functions-item">
            <img class="icon-item" src="../assets/core-functions-4@3x.png" />
            <div class="desc-head">高安全性</div>
            <div class="desc-wrap">
              采用抗攻击设计，防止恶意节点通过分叉或双花攻击破坏共识，并避免高负载下的共识分裂。
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- 创新技术 -->
    <div class="innovation-container" data-aos="fade-up">
      <div class="top-container">
        <div class="innovation-title" data-aos="fade-up" data-aos-delay="200">创新技术</div>
        <div class="innovation-desc" data-aos="fade-up" data-aos-delay="300">
          Mazzaroth是一个去中心化、具备高吞吐量和具备智能合约功能并且ZK（Zero-knowledge）友好的公共区块链平台，基于BlockDag。其核心组件是Mazzaroth
          Virtual
          Machine，MVM，它是一个图灵完备的虚拟机，能够执行智能合约代码，在设计上先天对Zero-knowledg友好并且践行函数式思想，脱离冯诺伊曼架构影响的形式化虚拟机。
        </div>
        <div class="code-wrap" data-aos="fade-up" data-aos-delay="400">写点代码装装</div>
      </div>
      <el-row :gutter="40" class="column-layout" data-aos="fade-up">
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="innovation-points-wrap" data-aos="fade-up" data-aos-delay="300">
          <div class="innovation-point-item">
            <img class="point-item" src="../assets/core-functions-5@3x.png" />
            <div class="point-head">PoW原教旨主义</div>
            <div class="point-wrap">
              PoW用于选择关键区块，为DAG中的交易提供全局顺序，解决了传统DAG在智能合约支持上的局限性。
            </div>
          </div></el-col
        >
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="innovation-points-wrap" data-aos="fade-up" data-aos-delay="400">
          <div class="innovation-point-item">
            <img class="point-item" src="../assets/core-functions-6@3x.png" />
            <div class="point-head">高效排序算法</div>
            <div class="point-wrap">
              递归计算past(B,
              G)子图的排序，结合拓扑排序优化剩余区块的处理，确保状态根的高效计算。
            </div>
          </div></el-col
        >
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="innovation-points-wrap" data-aos="fade-up" data-aos-delay="500">
          <div class="innovation-point-item">
            <img class="point-item" src="../assets/core-functions-7@3x.png" />
            <div class="point-head">动态难度调整</div>
            <div class="point-wrap">
              基于DIS（距离指标）和BPD（每单位延迟内挖掘的块数）动态调整PoW难度，平衡吞吐量与分叉风险。
            </div>
          </div></el-col
        >
        <el-col :xs="24" :sm="6" :md="6" :lg="6" class="innovation-points-wrap" data-aos="fade-up" data-aos-delay="600">
          <div class="innovation-point-item">
            <img class="point-item" src="../assets/core-functions-8@3x.png" />
            <div class="point-head">高吞吐量</div>
            <div class="point-wrap">
              在高BPD场景下最大化网络吞吐量，同时通过快速状态最终性支持智能合约的即时执行，满足去中心化应用需求。
            </div>
          </div></el-col
        >
      </el-row>
      <div class="more-text" data-aos="fade-up" data-aos-delay="600">更多资料</div>
    </div>
    <!-- 加入我们 -->
    <div class="join-container">
      <!-- 加入我们 -->
      <div class="join-desc-wrap">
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
    <!-- 公开捐赠 -->
    <div class="donate-container">
      <div class="donate-title-wrap">
        <div class="donate-title" data-aos="fade-up" data-aos-delay="200">欢迎公开捐赠</div>
        <div class="donate-desc" data-aos="fade-up" data-aos-delay="300">通过加密货币结账进行简单捐赠</div>
      </div>
      <div class="donate-wallet-wrap" data-aos="fade-up" data-aos-delay="350">
        <MiddleEllipsis preText="地址：" text="0x112240eD817111ba89Ebfceb51A54A1aFb667eA0"  />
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
      <div class="site-desc">本网站由 Mazzaroth 社区成员用❤️创建和维护</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import MiddleEllipsis from '@/components/MiddleEllipsis.vue'
</script>
<style scoped lang="scss">
.home-page-container {
  height: calc(100vh - 86px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 58px;

  background-image: url("../assets/home-bg@1x.png");
  background-position: bottom;
  background-size: cover;
  background-repeat: no-repeat;
  padding: 0 24px;
  .home-logo-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    .mazzaroth-img {
      width: 80px;
      height: 80px;
    }
    .mazzaroth-gradient-text {
      font-size: 52px;
      font-weight: bold;
      background: linear-gradient(to bottom, #fff 25%, #000 100%);
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }
  .home-desc-wrap {
    width: 100%;
    box-sizing: border-box;
    max-width: 960px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 28px;
    color: #ffffff;

    padding: 32px 24px;
    margin: 0 24px;

    background: linear-gradient(
      90deg,
      rgba(70, 70, 70, 0.4) 0%,
      rgba(0, 0, 0, 0.4) 53.37%,
      rgba(102, 102, 102, 0.4) 100%
    );
    border-radius: 20px;

    .desc-title {
      font-size: 20px;
    }
    .desc-detail {
      font-size: 16px;
      line-height: 24px;
      text-align: center;
    }
    .desc-github {
      font-size: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
      .github-link {
        color: #a094ff;
        font-size: 16px;
      }
    }
  }
}
.core-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 111px 24px;
  gap: 40px;
  margin-bottom: 0;
  .core-title {
    font-weight: 900;
    font-size: 32px;
    line-height: 39px;
    text-align: center;
    color: #ffffff;
  }
  .core-items {
    width: 100%;
    .core-functions-item {
      max-width: 200px;
      padding: 20px 0;
      .icon-item {
        width: 28px;
        height: 28px;
        margin-bottom: 16px;
      }
      .desc-head {
        font-weight: 700;
        font-size: 16px;
        line-height: 19px;

        color: #ffffff;
        margin-bottom: 12px;
      }
      .desc-wrap {
        font-weight: 400;
        font-size: 12px;
        line-height: 18px;
        color: rgba(255, 255, 255, 0.6);
      }
    }
  }

  // 媒体查询：小于768px的屏幕
  @media (max-width: 767px) {
    .core-items {
      .core-functions-item {
        max-width: 100%;
        width: 100%;
        .icon-item {
          width: 30%;
          height: 30%;
          display: block;
          margin: 0 auto;
          margin-bottom: 16px;
        }
      }
    }
  }
}
.innovation-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 85px 24px 60px 24px;

  background-image: url("../assets/home-bg-2@1x.png");
  background-position: top;
  background-size: cover;
  background-repeat: no-repeat;
  .top-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .innovation-title {
    font-weight: 900;
    font-size: 32px;
    line-height: 39px;
    color: #ffffff;
    margin: 20px 0 32px 0;
  }
  .innovation-desc {
    max-width: 920px;
    font-size: 16px;
    line-height: 24px;
    color: rgba(255, 255, 255, 0.6);
    margin-bottom: 70px;
  }
  .code-wrap {
    font-size: 16px;
    line-height: 24px;
    color: rgba(255, 255, 255, 0.6);

    width: 100%;
    max-width: 378px;
    padding: 34px 0;
    background: rgba(0, 0, 0, 0.9);
    border-radius: 8px;
    text-align: center;
    margin-bottom: 136px;

    border: 0.5px solid rgba(255, 255, 255, 0.6);
  }
  .innovation-points-wrap {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: 18px;
    .innovation-point-item {
      width: 200px;
      padding: 20px 0;
      .point-item {
        width: 28px;
        height: 28px;
        margin-bottom: 16px;
      }
      .point-head {
        font-weight: 700;
        font-size: 16px;
        line-height: 19px;

        color: #ffffff;
        margin-bottom: 12px;
      }
      .point-wrap {
        font-weight: 400;
        font-size: 12px;
        line-height: 18px;
        color: rgba(255, 255, 255, 0.6);
      }
    }
  }
  // 媒体查询：小于768px的屏幕
  @media (max-width: 767px) {
    .innovation-points-wrap {
      .innovation-point-item {
        max-width: 100%;
        width: 100%;
        .point-item {
          width: 30%;
          height: auto;
          display: block;
          margin: 0 auto;
          margin-bottom: 16px;
        }
      }
    }
  }
  .more-text {
    font-size: 16px;
    line-height: 24px;
    color: #ffffff;
  }
}
// 媒体查询：小于768px的屏幕
@media (max-width: 767px) {
  .innovation-container {
    background: none;
    .top-container {
      background-image: url("../assets/home-bg-2@1x.png");
      background-position: top;
      background-size: cover;
      background-repeat: no-repeat;
    }
  }
}
.join-container {
  background-image: url("../assets/home-bg-3@1x.png");
  background-position: center 30%;
  background-size: contain;
  background-repeat: no-repeat;
  padding: 0 24px;
  .join-desc-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 80px;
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
      text-align: center;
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
}
.donate-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 232px 24px 0 24px;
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
.column-layout {
  margin-left: 0 !important;
  margin-right: 0 !important;
}
</style>
