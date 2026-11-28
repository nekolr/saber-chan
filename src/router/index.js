import { createRouter, createWebHashHistory } from 'vue-router'
import ImageUpload from '@/components/ImageUpload.vue'
import Login from '@/views/Login.vue'
import Images from '@/views/Images.vue'
import store from '@/store'
import { getToken } from '@/utils/token'

const routes = [
  {
    path: '/',
    name: 'Root',
    meta: { requiresAuth: true },
    components: {
      content: ImageUpload
    }
  },
  {
    path: '/login',
    name: 'Login',
    components: {
      content: Login
    }
  },
  {
    path: '/images',
    name: 'Images',
    meta: { requiresAuth: true },
    components: {
      content: Images
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (from.name === 'Root' && to.name !== 'Root') {
    store.commit('links/setShowShare', false)
  }
  if (to.meta.requiresAuth && !getToken()) {
    next({
      name: 'Login',
      query: to.fullPath && to.fullPath !== '/' ? { redirect: to.fullPath } : {}
    })
    return
  }
  next()
})

export default router
