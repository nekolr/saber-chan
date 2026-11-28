<template>
  <a-config-provider
    :autoInsertSpaceInButton="autoInsertSpaceInButton"
    :locale="antdLocale"
  >
    <div class="app-wrapper">
      <Header />
      <router-view name="content"></router-view>
      <Links />
      <!-- 只起到占位的作用 -->
      <div class="s-placeholder"></div>
      <Footer />
    </div>
  </a-config-provider>
</template>

<script>
import "ant-design-vue/es/message/style/css";
import Header from "./views/layout/Header.vue";
import Links from "./components/Share.vue";
import Footer from "./views/layout/Footer.vue";
import zhCN from "ant-design-vue/es/locale/zh_CN";
import enUS from "ant-design-vue/es/locale/en_US";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import "dayjs/locale/en";
import { computed, watch } from "vue";
import { useI18n } from "vue-i18n";

export default {
  name: "App",
  components: {
    Header,
    Links,
    Footer,
  },
  setup() {
    const { locale } = useI18n();

    const antdLocale = computed(() => (locale.value === "en-US" ? enUS : zhCN));

    watch(
      locale,
      (val) => {
        dayjs.locale(val === "en-US" ? "en" : "zh-cn");
      },
      { immediate: true }
    );

    return {
      autoInsertSpaceInButton: false,
      antdLocale,
    };
  },
};
</script>

<style>
body {
  margin: 0px auto;
}

.s-placeholder {
  height: 42px;
}
</style>
