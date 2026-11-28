import { lStorage } from './cache'

const TOKEN_CODE = 'access_token'

/**
 * 从 JWT payload 的 exp 声明解析剩余有效秒数（与后端 JWT_PERIOD 动态保持一致）
 */
function resolveTokenTtlSeconds(token) {
  if (typeof token !== 'string') {
    return null
  }
  const parts = token.split('.')
  if (parts.length !== 3) {
    return null
  }
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
    const payload = JSON.parse(atob(padded))
    if (typeof payload.exp === 'number') {
      const ttl = Math.floor(payload.exp - Date.now() / 1000)
      return ttl > 0 ? ttl : 1
    }
  } catch {
    // 无法解析时交由后端 401 判定
  }
  return null
}

export function getToken() {
  return lStorage.get(TOKEN_CODE)
}

export function setToken(token) {
  const ttl = resolveTokenTtlSeconds(token)
  lStorage.set(TOKEN_CODE, token, ttl)
}

export function removeToken() {
  lStorage.remove(TOKEN_CODE)
}
