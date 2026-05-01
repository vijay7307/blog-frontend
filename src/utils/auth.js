export const AUTH_STORAGE_KEY = 'blog-editor-auth'

const emptyAuth = {
  token: '',
  user: null,
}

const parseJson = (value) => {
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

const decodeSegment = (segment) => {
  try {
    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/')
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      '=',
    )

    return JSON.parse(window.atob(padded))
  } catch {
    return null
  }
}

export const decodeToken = (token) => {
  if (!token || typeof window === 'undefined') {
    return null
  }

  const parts = token.split('.')

  if (parts.length < 2) {
    return null
  }

  return decodeSegment(parts[1])
}

export const normalizeUser = (rawUser, token = '') => {
  const fallback = decodeToken(token) ?? {}
  const source =
    rawUser && typeof rawUser === 'object' && !Array.isArray(rawUser) ? rawUser : {}

  const id =
    source._id ||
    source.id ||
    source.userId ||
    source.sub ||
    fallback._id ||
    fallback.id ||
    fallback.userId ||
    fallback.sub ||
    ''

  const email = source.email || fallback.email || ''
  const name =
    source.name ||
    source.username ||
    source.fullName ||
    fallback.name ||
    fallback.username ||
    (email ? email.split('@')[0] : 'Writer')

  return {
    ...fallback,
    ...source,
    id: id ? String(id) : '',
    email,
    name,
  }
}

export const extractAuthPayload = (payload) => {
  const root =
    payload?.data &&
    typeof payload.data === 'object' &&
    !Array.isArray(payload.data)
      ? payload.data
      : payload

  const token =
    root?.token ||
    root?.jwt ||
    root?.accessToken ||
    root?.data?.token ||
    root?.data?.accessToken ||
    ''

  const user = normalizeUser(
    root?.user || root?.profile || root?.data?.user || root?.data?.profile || null,
    token,
  )

  return { token, user }
}

export const persistAuth = (auth) => {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth))
}

export const readStoredAuth = () => {
  if (typeof window === 'undefined') {
    return emptyAuth
  }

  const saved = parseJson(window.localStorage.getItem(AUTH_STORAGE_KEY))

  if (!saved?.token) {
    return emptyAuth
  }

  return {
    token: saved.token,
    user: normalizeUser(saved.user, saved.token),
  }
}

export const clearStoredAuth = () => {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY)
}
