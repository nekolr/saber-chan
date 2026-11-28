<template>
  <header>
    <div class="header">
      <router-link class="logo" to="/">
        <svg class="animation" height="30" width="105" xmlns="http://www.w3.org/2000/svg">
          <text stroke-dasharray="90 310" stroke-width="0.5px" text-shadow="0 0 1px #fb9a40" stroke="#fb9a40" fill="none" text-transform="uppercase" y="100%" x="50%" text-anchor="middle" font-family="saber-chan" font-size="30">Saber 酱
            <animate attributeName="stroke-dashoffset" begin="-2s" dur="8s" from="0" to="-400" repeatCount="indefinite"></animate>
          </text>
          <text stroke-dasharray="90 310" stroke-width="0.5px" text-shadow="0 0 1px #f38181" stroke="#f38181" fill="none" text-transform="uppercase" y="100%" x="50%" text-anchor="middle" font-size="30" font-family="saber-chan">Saber 酱
            <animate attributeName="stroke-dashoffset" begin="-4s" dur="8s" from="0" to="-400" repeatCount="indefinite"></animate>
          </text>
          <text stroke-dasharray="90 310" stroke-width="0.5px" text-shadow="0 0 1px #ffb4ac" stroke="#ffb4ac" fill="none" text-transform="uppercase" y="100%" x="50%" text-anchor="middle" font-size="30" font-family="saber-chan">Saber 酱
            <animate attributeName="stroke-dashoffset" begin="-6s" dur="8s" from="0" to="-400" repeatCount="indefinite"></animate>
          </text>
          <text stroke-dasharray="90 310" stroke-width="0.5px" text-shadow="0 0 1px #7189bf" stroke="#7189bf" fill="none" text-transform="uppercase" y="100%" x="50%" text-anchor="middle" font-size="30" font-family="saber-chan">Saber 酱
            <animate attributeName="stroke-dashoffset" begin="-8s" dur="8s" from="0" to="-400" repeatCount="indefinite"></animate>
          </text>
        </svg>
        <svg class="text" height="30" width="105" xmlns="http://www.w3.org/2000/svg">
          <text font-family="saber-chan" font-size="30" fill="#777" y="100%" x="0">Saber 酱</text>
        </svg>
      </router-link>
      <div class="r-dropdown">
        <a class="lang-switch" @click.prevent="toggleLocale" href="javascript:void(0)">
          {{ locale === "zh-CN" ? "EN" : "中文" }}
        </a>
        <a-dropdown v-if="isLoggedIn" :trigger="['click']">
          <a class="ant-dropdown-link" @click.prevent>
            {{ userInfo.username }}
            <DownOutlined />
          </a>
          <template #overlay>
            <a-menu @click="handleDropdown">
              <a-menu-item key="images">{{ $t("user.myImages") }}</a-menu-item>
              <a-menu-item key="logout">{{ $t("user.logout") }}</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
        <a v-else @click.prevent="login" href="javascript:void(0)">{{
          $t("user.login")
        }}</a>
      </div>
    </div>
  </header>
</template>

<script>
import "ant-design-vue/es/modal/style/css";
import { DownOutlined } from "@ant-design/icons-vue";
import { useRoute, useRouter } from "vue-router";
import { computed, onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { userApi } from "@/apis/user";
import { useStore } from "vuex";
import { getToken } from "@/utils/token";
import { setLocale } from "@/i18n";

export default {
  name: "Header",
  components: {
    DownOutlined,
  },
  setup() {
    const router = useRouter();
    const route = useRoute();
    const store = useStore();
    const { locale } = useI18n();

    const userInfo = computed(() => store.getters["user/getUser"]);
    const isLoggedIn = computed(() => Boolean(userInfo.value && userInfo.value.username));
    let fetchingUser = false;

    // 获取当前用户信息
    const getUserInfo = () => {
      if (route.path === "/login" || !getToken() || isLoggedIn.value || fetchingUser) {
        return Promise.resolve();
      }
      fetchingUser = true;
      return userApi
        .getCurrentUserInfo()
        .then((res) => {
          if (res) {
            store.commit("user/set", res);
          }
        })
        .catch(() => {
          if (router.currentRoute.value.name !== "Login") {
            router.push({ name: "Login" });
          }
        })
        .finally(() => {
          fetchingUser = false;
        });
    };

    // 登录
    const login = () => {
      if (router.currentRoute.value.name !== "Login") {
        router.push({ name: "Login" });
      }
    };

    // 切换语言
    const toggleLocale = () => {
      setLocale(locale.value === "zh-CN" ? "en-US" : "zh-CN");
    };

    // 处理 dropdown
    const handleDropdown = (event) => {
      if (event.key === "logout") {
        store.dispatch("account/logout", { confirm: true });
      }
      if (event.key === "images") {
        router.push({ name: "Images" });
      }
    };

    onMounted(() => {
      getUserInfo();
    });

    watch(
      () => route.path,
      () => {
        getUserInfo();
      }
    );

    return {
      login,
      locale,
      toggleLocale,
      handleDropdown,
      userInfo,
      isLoggedIn,
    };
  },
};
</script>

<style>
@font-face {
  font-family: "saber-chan";
  src: url("@/assets/saber-chan.woff") format("woff");
  font-weight: normal;
  font-style: normal;
}
</style>

<style scoped>
@media (min-width: 768px) {
  .header {
    width: 750px;
  }
}

@media (min-width: 992px) {
  .header {
    width: 880px;
  }
}

@media (min-width: 1200px) {
  .header {
    width: 980px;
  }
}

header {
  background: #f8f8f8;
}

.header {
  margin: 0 auto;
}

.header a {
  text-decoration: none;
}

.saber-chan {
  font-family: "saber-chan";
}

svg.text {
  display: inline;
  opacity: 1;
  width: auto;
  transition: 0.5s;
}

svg.animation {
  display: inline;
  opacity: 0;
  width: 0;
  transition: 0.5s;
}

a.logo:hover svg.text {
  opacity: 0;
  width: 0;
}

a.logo:hover svg.animation {
  opacity: 1;
  width: auto;
}

a.logo {
  font-weight: 600;
  display: inline-block;
  margin: 15px 0 15px 10px;
  width: 105px;
}

.r-dropdown {
  float: right;
  margin-top: 32px;
  margin-right: 10px;
  font-size: 14px;
}

.lang-switch {
  margin-right: 16px;
  color: #777;
}
</style>
