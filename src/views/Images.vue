<template>
  <div class="container">
    <div class="image-container">
      <Card
        v-for="item of imageList"
        :key="item.id"
        :image="item"
        @preview="handlePreview"
        @deleted="handleDeleted"
      />
    </div>
    <div class="s-page">
      <a-pagination
        :total="totalSize"
        :pageSize="queryParams.size"
        v-model:current="queryParams.page"
        :show-total="total => $t('image.total', { total })"
        show-quick-jumper
        :show-size-changer="false"
        @change="getImages"
        :style="pageStyle"
      />
    </div>
    <a-modal
      v-model:visible="previewVisible"
      :title="previewTitle"
      :footer="null"
      width="800px"
      centered
    >
      <img v-if="previewUrl" :src="previewUrl" :alt="previewTitle" class="preview-img" />
    </a-modal>
  </div>
</template>

<script>
import { imageApi } from "@/apis/image";
import Card from "@/components/Card.vue";
import { mapMutations } from "vuex";

export default {
  name: "Images",
  components: {
    Card,
  },
  data() {
    return {
      pageStyle: {
        height: "50px",
        marginTop: "20px",
      },
      queryParams: {
        page: 1,
        size: 20,
      },
      imageList: [],
      totalSize: 0,
      requestSeq: 0,
      previewVisible: false,
      previewUrl: "",
      previewTitle: "",
    };
  },
  created() {
    // 隐藏分享链接
    this.setShowShare(false);
    this.getImages(1);
  },
  methods: {
    ...mapMutations("links", {
      setShowShare: "setShowShare",
    }),
    // 获取用户的图片列表（使用递增序号防止快速翻页竞态，失败时回退页码）
    getImages(current) {
      const prevPage = this.queryParams.page;
      const seq = ++this.requestSeq;
      this.queryParams.page = current;
      return imageApi
        .getImages(this.queryParams)
        .then((res) => {
          if (seq !== this.requestSeq) {
            return;
          }
          if (res) {
            this.imageList = res.content || [];
            this.totalSize = res.page?.totalElements || 0;
          }
        })
        .catch(() => {
          if (seq === this.requestSeq) {
            this.queryParams.page = prevPage;
          }
        });
    },
    handlePreview(image) {
      this.previewUrl = `${this.$serverUrl}/images/${image.shortName}`;
      this.previewTitle = image.originName || image.shortName;
      this.previewVisible = true;
    },
    handleDeleted() {
      const targetPage =
        this.imageList.length <= 1 && this.queryParams.page > 1
          ? this.queryParams.page - 1
          : this.queryParams.page;
      this.getImages(targetPage);
    },
  },
};
</script>

<style scoped>
@media (min-width: 768px) {
  .image-container {
    width: 540px;
  }
}

@media (min-width: 992px) {
  .image-container {
    width: 790px;
  }
}

@media (min-width: 1200px) {
  .image-container {
    width: 1040px;
  }
}

.image-container {
  margin: 5px auto;
  display: flex;
  flex-wrap: wrap;
}

.s-page {
  margin: 20px auto;
  height: 50px;
  text-align: center;
}

.preview-img {
  display: block;
  max-width: 100%;
  max-height: 75vh;
  margin: 0 auto;
}
</style>
