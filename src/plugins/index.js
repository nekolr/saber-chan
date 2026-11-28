import axios from './axios'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faHeart, faSearch, faLink, faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import i18n from '../i18n'

export default {
  async install(app) {
    app.config.globalProperties.$serverUrl = process.env.APP_SERVER_URL || window.location.protocol + '//' + window.location.host
    app.config.globalProperties.$appVersion = process.env.APP_VERSION

    // axios 挂载全局
    app.config.globalProperties.$axios = axios

    app.use(i18n)

    // 按需加载 icon
    library.add(faHeart, faSearch, faLink, faTrash)
    app.component('font-awesome-icon', FontAwesomeIcon)
  }
}
