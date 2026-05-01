import { createContext, useContext, useMemo, useState } from 'react'
import api from '@/api/axios'
import {
  clearStoredAuth,
  extractAuthPayload,
  persistAuth,
  readStoredAuth,
} from '@/utils/auth'

const AuthContext = createContext(null)

const saveSession = (payload, setToken, setUser) => {
  persistAuth(payload)
  setToken(payload.token)
  setUser(payload.user)
}

export function AuthProvider({ children }) {
  const stored = readStoredAuth()
  const [token, setToken] = useState(stored.token)
  const [user, setUser] = useState(stored.user)
  const [authLoading, setAuthLoading] = useState(false)

  const login = async (credentials) => {
    setAuthLoading(true)

    try {
      const response = await api.post('/auth/login', credentials)
      const auth = extractAuthPayload(response.data)

      if (!auth.token) {
        throw new Error('Authentication token was not returned by the server.')
      }

      saveSession(auth, setToken, setUser)
      return auth.user
    } finally {
      setAuthLoading(false)
    }
  }

  const register = async (payload) => {
    setAuthLoading(true)

    try {
      const response = await api.post('/auth/register', payload)
      const auth = extractAuthPayload(response.data)

      if (auth.token) {
        saveSession(auth, setToken, setUser)
        return auth.user
      }

      const loginResponse = await api.post('/auth/login', {
        email: payload.email,
        identifier: payload.email,
        password: payload.password,
      })
      const loginAuth = extractAuthPayload(loginResponse.data)

      if (!loginAuth.token) {
        throw new Error('Registration succeeded, but no token was returned.')
      }

      saveSession(loginAuth, setToken, setUser)
      return loginAuth.user
    } finally {
      setAuthLoading(false)
    }
  }

  const logout = () => {
    clearStoredAuth()
    setToken('')
    setUser(null)
  }

  const value = useMemo(
    () => ({
      token,
      user,
      authLoading,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [token, user, authLoading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
