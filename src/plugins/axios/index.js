import axios from 'axios'
import store from '@/store'
import { getToken } from '@/utils/token'
import { message } from 'ant-design-vue'
import i18n from '@/i18n'

const TOKEN_PREFIX = 'Bearer '
const LOGIN_URI = '/auth/login'
const UNAUTHORIZED_TOAST_COOLDOWN_MS = 2000

let lastUnauthorizedToastAt = 0

// 创建一个 axios 实例
const service = axios.create({
  baseURL: process.env.APP_SERVER_URL,
  timeout: 10000,
  withCredentials: false
})

// 注销操作
function logout() {
  store.dispatch('account/logout')
}

// 显示错误
function errorLog(error) {
  message.error(error.message, 2)
}

// 防抖显示 401 提示，避免并发请求同时失效弹多次 toast
function notifyUnauthorized(error) {
  const now = Date.now()
  if (now - lastUnauthorizedToastAt >= UNAUTHORIZED_TOAST_COOLDOWN_MS) {
    lastUnauthorizedToastAt = now
    const msg = error.response?.data?.message || i18n.global.t('user.pleaseLogin')
    message.warning(msg, 2)
  }
}

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 如果是登录请求，则不需要加上 Token
    if (config.url !== LOGIN_URI) {
      const token = getToken()
      if (token) {
        config.headers['Authorization'] = TOKEN_PREFIX + token
      }
    }
    config.headers['Accept-Language'] = i18n.global.locale.value
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    if (response.status === 401) {
      return Promise.reject(response.data)
    }
    return response.data
  },
  error => {
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }
    if (error && error.response) {
      if (error.response.status === 401) {
        notifyUnauthorized(error)
        logout()
        return Promise.reject(error)
      }
      error.message = error.response.data?.message || i18n.global.t('networkError')
    } else {
      error.message = i18n.global.t('networkError')
    }
    errorLog(error)
    return Promise.reject(error)
  }
)

export default service
