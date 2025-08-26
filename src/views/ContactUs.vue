<template>
  <div class="contact-container">
    <!-- 加入我们 -->
    <div class="join-container">
      <div class="title" data-aos="fade-up" data-aos-delay="100">加入我们</div>
      <div class="desc-wrap" data-aos="fade-up" data-aos-delay="200">
        <div class="desc">
          我们是一个刚刚起步的社区项目，就像一个刚刚出生的婴儿，
        </div>
        <div class="desc">
          欢迎大家加入这个项目，我们一起来将这个”婴儿”抚养长大。
        </div>
        <div class="desc">欢迎加入 Mazzaroth社区！</div>
      </div>
      <div class="details-wrap">
        <div class="detail-item" data-aos="fade-up" data-aos-delay="300">
          Mazzaroth 是一个 100% 开源项目，没有人能够控制Mazzaroth。我们的目标是建立一个包容的社区，让每个人都像石榴一样牢牢团结在一起，并推动Mazzaroth的目标，实现Mazzaroth的愿景。
        </div>
        <div class="detail-item divide-item" data-aos="fade-up" data-aos-delay="350">
          Mazzaroth也致力于奖励社区的参与和贡献。我们定期设立开发者赏金计划和社区资金池，目前我们运营着一个社区捐赠开发基金来奖励开发者。我们强烈建议您在 Discord 上关注我们，以获取最新动态和新闻。
        </div>
        <div class="detail-item" data-aos="fade-up" data-aos-delay="400">
          欢迎加入致力于尖端 DLT 技术的志愿者、贡献者和开发人员的充满活力的生态系统。
        </div>
      </div>
    </div>
    <!-- 目前需求 -->
    <div class="recruitment-container">
      <div class="title" data-aos="fade-up" data-aos-delay="200">目前需求</div>
      <div class="positions-wrap">
        <div class="position-btn" data-aos="fade-up" data-aos-delay="300">开发人员</div>
        <div class="position-btn" data-aos="fade-up" data-aos-delay="400">布道者</div>
        <div class="position-btn" data-aos="fade-up" data-aos-delay="500">运营人员</div>
        <div class="position-btn" data-aos="fade-up" data-aos-delay="600">筹款人员</div>
        <div class="position-btn" data-aos="fade-up" data-aos-delay="700">DISCORD</div>
      </div>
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
    <!-- 公开捐赠 -->
    <Donate :haveBg="false" />
  </div>
</template>
<script setup>
import Donate from "@/components/Donate.vue";
</script>
<style scoped lang="scss">
.contact-container {
  color: #ffffff;
  padding: 0 24px;

  .join-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 0px;
    gap: 28px;
    margin-bottom: 40px;
    .title {
      font-weight: 900;
      font-size: 24px;
    }
    .desc-wrap {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 40px 20px;
      box-sizing: border-box;
      text-align: center;

      width: 100%;
      max-width: 1080px;

      background: linear-gradient(
        180deg,
        rgba(98, 0, 255, 0.3) 0%,
        rgba(59, 0, 153, 0.3) 100%
      );
      border-radius: 12px;
      .desc {
        font-weight: 700;
        font-size: 16px;
        line-height: 24px;
      }
    }
    .details-wrap {
      max-width: 1080px;
      .detail-item {
        font-size: 16px;
        line-height: 28px;
        text-align: justify;
      }
      .divide-item {
        margin-bottom: 40px;
      }
    }
  }
  .recruitment-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 0px;
    gap: 28px;
    margin-bottom: 93px;

    .title {
      font-weight: 900;
      font-size: 24px;
    }
    .positions-wrap {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 28px;
      flex-wrap: wrap;
      .position-btn {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        width: 144px;
        height: 54px;
        background: #5b23b5;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 700;
      }
    }
  }
  .follow-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 28px;
    padding-bottom: 40px;
    margin-bottom: 62px;
    .follow-title {
      font-weight: 900;
      font-size: 24px;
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
</style>
