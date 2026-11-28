import request from '@/plugins/axios'

// 图片列表与删除 URI
const IMAGES_URI = '/api/images'
// 图片上传 URI
const UPLOAD_URI = '/api/upload'

export const imageApi = {
  // 获取用户的图片列表
  getImages(params) {
    return request({
      url: IMAGES_URI,
      method: 'get',
      params
    })
  },
  // 删除图片
  deleteImage(id) {
    return request({
      url: IMAGES_URI,
      method: 'delete',
      params: { id }
    })
  },
  // 上传图片
  uploadImage(file, config = {}) {
    const formData = new FormData()
    formData.append('image', file)
    return request({
      url: UPLOAD_URI,
      method: 'post',
      data: formData,
      timeout: 60000,
      ...config
    })
  }
}
