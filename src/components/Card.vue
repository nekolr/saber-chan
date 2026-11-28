<template>
  <div class="s-card s-card-bordered">
    <div class="s-card-body">
      <img
        class="s-card-body-img"
        :src="imageUrl"
        :alt="image.originName || image.shortName"
      />
    </div>
    <ul class="icon">
      <li>
        <a
          href="javascript:void(0)"
          :title="$t('image.preview')"
          @click.prevent="$emit('preview', image)"
        >
          <font-awesome-icon icon="search" />
        </a>
      </li>
      <li>
        <a
          href="javascript:void(0)"
          :title="$t('links.copy')"
          @click.prevent="handleCopy"
        >
          <font-awesome-icon icon="link" />
        </a>
      </li>
      <li>
        <a
          href="javascript:void(0)"
          :title="$t('image.delete')"
          @click.prevent="handleDelete"
        >
          <font-awesome-icon icon="trash" />
        </a>
      </li>
    </ul>
    <div class="s-card-content">
      <h3 class="title">{{ image.shortName }}</h3>
      <span class="post">{{ postTime }}</span>
    </div>
  </div>
</template>

<script>
import dayjs from "dayjs";
import { message, Modal } from "ant-design-vue";
import { imageApi } from "@/apis/image";
import { copyText } from "@/utils/clipboard";

export default {
  name: "Card",
  props: {
    image: {
      type: Object,
      required: true,
    },
  },
  emits: ["preview", "deleted"],
  computed: {
    imageUrl() {
      return `${this.$serverUrl}/images/${this.image.shortName}`;
    },
    postTime() {
      return dayjs(this.image.createTime).format("YYYY-MM-DD HH:mm:ss");
    },
  },
  methods: {
    async handleCopy() {
      const ok = await copyText(this.imageUrl);
      if (ok) {
        message.success(this.$t("links.successfulCopy"), 2);
      } else {
        message.error(this.$t("links.copyFailed"), 2);
      }
    },
    handleDelete() {
      Modal.confirm({
        title: this.$t("image.delete"),
        content: this.$t("image.confirmDelete"),
        onOk: () => {
          return imageApi
            .deleteImage(this.image.id)
            .then(() => {
              message.success(this.$t("image.deleteSuccess"), 2);
              this.$emit("deleted", this.image.id);
            })
            .catch(() => {
              // 错误提示与 401 登出已由 Axios 拦截器统一处理，此处吞掉 rejection 以确保确认弹窗正常关闭
            });
        },
      });
    },
  },
};
</script>

<style scoped>
.s-card {
  text-align: center;
  width: 250px;
  height: 250px;
  margin: 5px;
  background: #fff;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.2s ease-in-out;
  overflow: hidden;
  position: relative;
}

.s-card::before {
  content: "";
  width: 150%;
  height: 150%;
  position: absolute;
  top: 50%;
  left: 50%;
  background-size: 32px 32px;
  background-color: rgba(0, 0, 0, 0.5);
  opacity: 0;
  z-index: 1;
  transform: translate(-50%, -50%) scale(0);
  transition: all 0.56s ease 0s;
}

.s-card:hover::before {
  opacity: 1;
  border-radius: 4px;
  transform: translate(-50%, -50%) scale(1);
}

.s-card:hover {
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.2);
  border-color: #eee;
  opacity: 1;
  border-radius: 4px;
  transform: translateY(0);
}

.s-card-bordered {
  border: 1px solid #e8eaec;
}

.s-card .icon {
  padding: 0;
  margin: 0;
  list-style: none;
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  white-space: nowrap;
  transform: translate(-50%, -50%);
  transition: all 0.3s ease 0s;
}

.s-card .icon li {
  display: inline-block;
  margin: 0 5px;
  transform: rotateX(90deg);
  transition: all 0.3s ease 0s;
}

.s-card .icon li:nth-child(2) {
  transition-delay: 0.1s;
}

.s-card .icon li:last-child {
  transition-delay: 0.2s;
}

.s-card:hover .icon li {
  transform: rotateX(0);
}

.s-card .icon li a {
  display: block;
  width: 35px;
  height: 35px;
  line-height: 35px;
  border-radius: 5px;
  background: #fff;
  font-size: 17px;
  color: #505050;
  z-index: 6;
  transition: all 0.3s ease 0s;
}

.s-card .icon li a:hover {
  background: #47ddc8;
  box-shadow: 0 0 10px #000;
  color: #fff;
}

.s-card-body {
  padding: 16px;
}

.s-card:hover .s-card-body-img {
  transform: scale(1.3);
}

.s-card-body-img {
  border-style: none;
  max-width: 220px;
  max-height: 220px;
  transition: all 0.3s ease 0s;
}

.s-card .s-card-content {
  width: 100%;
  position: absolute;
  bottom: 5px;
  left: 0;
  z-index: 1;
  transition: all 0.3s ease 0s;
}

.s-card .title {
  font-size: 16px;
  font-weight: 600;
  color: #47ddc8;
  text-shadow: 0 0 2px #000;
  opacity: 0;
  margin: 0 0 5px 0;
  padding: 0 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  position: relative;
  transform: translateY(100%);
  transition: all 0.5s ease 0s;
}

.s-card:hover .title {
  opacity: 1;
  transform: translateY(0);
}

.s-card .post {
  display: block;
  font-size: 14px;
  font-style: italic;
  color: #fff;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 5px;
  transform: translateX(-100%) rotateX(90deg);
  transition: all 0.5s ease 0s;
}

.s-card:hover .post {
  transform: translateY(0) rotate(0);
}
</style>
