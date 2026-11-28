import { isNullOrUndef } from '@/utils/is'

class Storage {
  constructor(option) {
    this.storage = option.storage
    this.prefixKey = option.prefixKey
  }

  getKey(key) {
    return `${this.prefixKey}${key}`.toUpperCase()
  }

  set(key, value, expire) {
    try {
      const stringData = JSON.stringify({
        value,
        time: Date.now(),
        expire: !isNullOrUndef(expire) ? new Date().getTime() + expire * 1000 : null,
      })
      this.storage.setItem(this.getKey(key), stringData)
    } catch {
      // 忽略隐私模式或配额溢出导致的存储异常
    }
  }

  get(key) {
    const { value } = this.getItem(key, {})
    return value
  }

  getItem(key, def = null) {
    let val = null
    try {
      val = this.storage.getItem(this.getKey(key))
    } catch {
      return def
    }
    if (!val) return def
    try {
      const data = JSON.parse(val)
      const { value, time, expire } = data
      if (isNullOrUndef(expire) || expire > new Date().getTime()) {
        return { value, time }
      }
      this.remove(key)
      return def
    } catch {
      this.remove(key)
      return def
    }
  }

  remove(key) {
    try {
      this.storage.removeItem(this.getKey(key))
    } catch {
      // 忽略存储移除异常
    }
  }

  clear() {
    try {
      this.storage.clear()
    } catch {
      // 忽略存储清空异常
    }
  }
}

export function createStorage({ prefixKey = '', storage = sessionStorage }) {
  return new Storage({ prefixKey, storage })
}
