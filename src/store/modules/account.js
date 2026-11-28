import { setToken, removeToken } from '@/utils/token'
import router from '@/router'
import { Modal } from 'ant-design-vue'
import i18n from '@/i18n'

export default {
  namespaced: true,
  actions: {
    /**
     * @description 登录
     * @param {Object} param context
     * @param {Object} param response 登录后获得的信息
     */
    login({ commit }, response) {
      return new Promise(resolve => {
        setToken(response.token)
        // 填充 vuex 用户信息
        commit('user/set', response.user, { root: true })
        // 结束
        resolve()
      })
    },
    /**
     * @description 注销用户并返回登录页面
     * @param {Object} param context
     * @param {Object} param confirm {Boolean} 是否需要确认
     */
    logout({ commit }, { confirm = false } = {}) {
      async function doLogout() {
        // 移除本地 token
        removeToken()
        // 清空 vuex 用户信息并隐藏分享面板
        commit('user/set', null, { root: true })
        commit('links/setShowShare', false, { root: true })
        // 跳转路由
        if (router.currentRoute.value.name !== 'Login') {
          router.push({
            name: 'Login'
          })
        }
      }
      // 判断是否需要确认
      if (confirm) {
        Modal.confirm({
          title: i18n.global.t('user.logout'),
          content: i18n.global.t('user.confirmLogout'),
          onOk: () => {
            doLogout()
          }
        })
      } else {
        doLogout()
      }
    }
  }
}
